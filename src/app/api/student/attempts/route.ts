import { NextResponse } from 'next/server';
import {
  authenticateStudentRequest,
  extractWorkspaceMeta,
  isTestAuthorizedForStudent,
  loadStudentEntitlementsFromDb,
  saveWorkspaceMeta,
} from '@/lib/studentWorkspaceStore';
import {
  type InProgressTestState,
  type StoredTestAttempt,
  type WorkspaceKey,
} from '@/lib/studentEntitlements';
import {
  calculateCpaScaledScore,
  getCpaMockQuestions,
  getJeeMockQuestions,
  getNeetMockQuestions,
  type QuestionType,
} from '@/app/test/[testId]/mockData';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

function scoreStaticQuestions(
  questions: QuestionType[],
  responses: Record<number, number | string>,
  isCpa = false
) {
  let score = 0;
  let correct = 0;
  let incorrect = 0;
  let unattempted = 0;

  const subjectMap = new Map<
    string,
    { correct: number; incorrect: number; unattempted: number; score: number }
  >();

  for (const q of questions) {
    const subj = q.subject || 'General';
    if (!subjectMap.has(subj)) {
      subjectMap.set(subj, { correct: 0, incorrect: 0, unattempted: 0, score: 0 });
    }
    const bucket = subjectMap.get(subj)!;
    const ans = responses[q.id];

    if (ans !== undefined && ans !== '') {
      let isCorrect = false;
      if (q.type === 'MCQ') {
        isCorrect = Number(ans) === Number(q.correctOption);
      } else if (q.type === 'Numerical') {
        isCorrect = parseFloat(String(ans)) === parseFloat(String(q.correctAnswer));
      }
      if (isCorrect) {
        score += isCpa ? 1 : 4;
        correct++;
        bucket.correct++;
        bucket.score += isCpa ? 1 : 4;
      } else {
        if (!isCpa) {
          score -= 1;
          bucket.score -= 1;
        }
        incorrect++;
        bucket.incorrect++;
      }
    } else {
      unattempted++;
      bucket.unattempted++;
    }
  }

  const attempted = correct + incorrect;
  const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

  const subjectBreakdown = Array.from(subjectMap.entries()).map(([subject, stats]) => {
    const sAtt = stats.correct + stats.incorrect;
    return {
      subject,
      ...stats,
      accuracy: sAtt > 0 ? Math.round((stats.correct / sAtt) * 100) : 0,
    };
  });

  const finalScore = isCpa
    ? calculateCpaScaledScore(questions, responses).scaledScore
    : score;

  return {
    totalQuestions: questions.length,
    maxMarks: isCpa ? 99 : questions.length * 4,
    score: finalScore,
    correctCount: correct,
    incorrectCount: incorrect,
    unattemptedCount: unattempted,
    accuracy,
    subjectBreakdown,
  };
}

export async function GET(req: Request) {
  const auth = await authenticateStudentRequest(req);
  if (!auth.ok) {
    return NextResponse.json(
      { success: false, error: auth.error },
      { status: auth.status }
    );
  }
  const { searchParams } = new URL(req.url);
  const attemptId = searchParams.get('attemptId');

  const meta = extractWorkspaceMeta(auth.user);
  const attempts = meta.testAttempts || [];
  if (attemptId) {
    const match = attempts.find((a) => String(a.attemptId) === String(attemptId));
    if (!match) {
      return NextResponse.json(
        { success: false, error: 'Attempt not found for this student.' },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, attempt: match });
  }
  return NextResponse.json({ success: true, attempts });
}

export async function PUT(req: Request) {
  const auth = await authenticateStudentRequest(req);
  if (!auth.ok) {
    return NextResponse.json(
      { success: false, error: auth.error },
      { status: auth.status }
    );
  }

  try {
    const body = await req.json();
    const { testId, testTitle, workspaceKey, responses, status, timeLeftSeconds, currentQuestionIndex } = body;
    if (!testId) {
      return NextResponse.json({ success: false, error: 'testId required.' }, { status: 400 });
    }

    const check = await isTestAuthorizedForStudent(auth.supabase, auth.user.id, String(testId));
    if (!check.authorized) {
      return NextResponse.json({ success: false, error: check.reason || 'Forbidden' }, { status: 403 });
    }

    const checkpoint: InProgressTestState = {
      testId: String(testId),
      testTitle: String(testTitle || testId),
      workspaceKey: (workspaceKey || 'jee-main') as WorkspaceKey,
      responses: responses && typeof responses === 'object' ? responses : {},
      status: status && typeof status === 'object' ? status : {},
      timeLeftSeconds: Math.max(0, Number(timeLeftSeconds || 0)),
      currentQuestionIndex: Math.max(0, Number(currentQuestionIndex || 0)),
      updatedAt: new Date().toISOString(),
    };

    await saveWorkspaceMeta(auth.supabase, auth.user, (current) => ({
      ...current,
      inProgressTests: {
        ...(current.inProgressTests || {}),
        [checkpoint.testId]: checkpoint,
      },
    }));

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to save progress.' },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const auth = await authenticateStudentRequest(req);
  if (!auth.ok) {
    return NextResponse.json(
      { success: false, error: auth.error },
      { status: auth.status }
    );
  }

  try {
    const body = await req.json();
    const testId = String(body.testId || '').trim();
    const responses: Record<number, number | string> =
      body.responses && typeof body.responses === 'object' ? body.responses : {};
    const timeTakenSeconds = Math.max(0, Number(body.timeTakenSeconds || 0));
    const questionSnapshots = Array.isArray(body.questionSnapshots)
      ? (body.questionSnapshots as QuestionType[])
      : null;

    if (!testId) {
      return NextResponse.json({ success: false, error: 'testId required.' }, { status: 400 });
    }

    const check = await isTestAuthorizedForStudent(auth.supabase, auth.user.id, testId);
    if (!check.authorized) {
      return NextResponse.json(
        { success: false, error: check.reason || 'Unauthorized test submission.' },
        { status: 403 }
      );
    }

    const { workspaces } = await loadStudentEntitlementsFromDb(auth.supabase, auth.user.id);

    const isCpa = testId.includes('cpa') || Boolean(body.isCpa);
    const isNeet = !isCpa && (testId.includes('med') || Boolean(body.isNeet));
    const isJeeAdv = !isCpa && testId.includes('mock-eng-2');
    const isCustom = testId.includes('ai-mock') || testId.includes('daily-challenge');

    // Compute score authoritatively on the backend
    let computed;
    if (!isCustom && (isCpa || testId.includes('mock-eng') || testId.includes('mock-med'))) {
      const qs = isCpa
        ? getCpaMockQuestions(testId)
        : isNeet
          ? getNeetMockQuestions(testId)
          : getJeeMockQuestions(testId);
      computed = scoreStaticQuestions(qs, responses, isCpa);
    } else if (questionSnapshots && questionSnapshots.length > 0) {
      computed = scoreStaticQuestions(questionSnapshots, responses, isCpa);
    } else {
      const totalQ = Math.max(1, Number(body.totalQuestions || 30));
      const answeredCount = Object.keys(responses).length;
      computed = {
        totalQuestions: totalQ,
        maxMarks: isCpa ? 99 : totalQ * 4,
        score: Number(body.score || 0),
        correctCount: Number(body.correctCount || 0),
        incorrectCount: Number(body.incorrectCount || 0),
        unattemptedCount: Math.max(0, totalQ - answeredCount),
        accuracy: Number(body.accuracy || 0),
        subjectBreakdown: Array.isArray(body.subjectBreakdown) ? body.subjectBreakdown : [],
      };
    }

    const workspaceKey: WorkspaceKey = isCpa
      ? 'finance-accounting'
      : isNeet
        ? 'neet'
        : isJeeAdv
          ? 'jee-advanced'
          : testId.includes('mock-eng')
            ? 'jee-main'
            : workspaces[0]?.workspaceKey || 'jee-main';

    const examLabel = isCpa
      ? 'US CPA'
      : isNeet
        ? 'NEET UG'
        : isJeeAdv
          ? 'JEE Advanced'
          : testId.includes('mock-eng')
            ? 'JEE Main'
            : workspaces[0]?.examLabel || 'ExamBoost Test';

    const testTitle = String(
      body.testTitle ||
        (isCustom
          ? 'AI Custom Practice Test'
          : `${examLabel} Mock Test`)
    );

    const attemptId = body.attemptId ? String(body.attemptId) : String(Date.now());

    const attempt: StoredTestAttempt = {
      attemptId,
      testId,
      testTitle,
      examLabel,
      workspaceKey,
      testType: isCustom ? 'Custom Test' : 'Mock Test',
      totalQuestions: computed.totalQuestions,
      maxMarks: computed.maxMarks,
      score: computed.score,
      accuracy: computed.accuracy,
      correctCount: computed.correctCount,
      incorrectCount: computed.incorrectCount,
      unattemptedCount: computed.unattemptedCount,
      timeTakenSeconds,
      completedAt: new Date().toISOString(),
      responses,
      subjectBreakdown: computed.subjectBreakdown,
      chapters: Array.isArray(body.chapters) ? body.chapters.slice(0, 12) : undefined,
      isCustom,
    };

    // Persist into public.user_tests when testId maps to an integer tests.id FK
    if (/^\d+$/.test(testId)) {
      await auth.supabase.from('user_tests').insert({
        user_id: auth.user.id,
        test_id: parseInt(testId, 10),
        score: attempt.score,
        accuracy: attempt.accuracy,
        time_spent_seconds: attempt.timeTakenSeconds,
        correct_qs: attempt.correctCount,
        wrong_qs: attempt.incorrectCount,
        skipped_qs: attempt.unattemptedCount,
        completed_at: attempt.completedAt,
      });
    }

    await saveWorkspaceMeta(auth.supabase, auth.user, (current) => {
      const nextAttempts = [
        attempt,
        ...(current.testAttempts || []).filter((a) => a.attemptId !== attemptId),
      ].slice(0, 40);

      const nextInProgress = { ...(current.inProgressTests || {}) };
      delete nextInProgress[testId];

      return {
        ...current,
        testAttempts: nextAttempts,
        inProgressTests: nextInProgress,
      };
    });

    return NextResponse.json({ success: true, attempt });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to record attempt.' },
      { status: 500 }
    );
  }
}
