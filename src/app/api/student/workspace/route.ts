import { NextResponse } from 'next/server';
import {
  authenticateStudentRequest,
  extractWorkspaceMeta,
  generateGenuineNotifications,
  loadStudentEntitlementsFromDb,
} from '@/lib/studentWorkspaceStore';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const ADMIN_EMAILS = ['harshbudhauliya892@gmail.com', 'pokicrazyyz@gmail.com'];

export async function GET(req: Request) {
  const auth = await authenticateStudentRequest(req);
  if (!auth.ok) {
    return NextResponse.json(
      { success: false, error: auth.error },
      { status: auth.status }
    );
  }

  const { user, supabase } = auth;

  try {
    const [{ packages, workspaces, hasAllAccess }, profileRes, dbTestsRes] =
      await Promise.all([
        loadStudentEntitlementsFromDb(supabase, user.id),
        supabase.from('profiles').select('*').eq('id', user.id).maybeSingle(),
        supabase
          .from('user_tests')
          .select('*')
          .eq('user_id', user.id)
          .order('completed_at', { ascending: false }),
      ]);

    const profileRow = profileRes?.data || null;
    const wsMeta = extractWorkspaceMeta(user);
    const emailLower = (user.email || '').toLowerCase();
    const isAdmin =
      profileRow?.role === 'admin' || ADMIN_EMAILS.includes(emailLower);

    // Public avatar URL if photo_path is stored
    let avatarUrl: string | null = null;
    if (profileRow?.photo_path) {
      const { data: pub } = supabase.storage
        .from('student-photos')
        .getPublicUrl(profileRow.photo_path);
      if (pub?.publicUrl) avatarUrl = pub.publicUrl;
    }

    // Merge server-stored attempts with any numeric DB user_tests rows not already represented
    const storedAttempts = wsMeta.testAttempts || [];
    const seenTestTimestamps = new Set(
      storedAttempts.map((a) => `${a.testId}|${a.completedAt.slice(0, 16)}`)
    );
    const mergedAttempts = [...storedAttempts];

    for (const row of dbTestsRes?.data || []) {
      const key = `${row.test_id}|${String(row.completed_at || '').slice(0, 16)}`;
      if (!seenTestTimestamps.has(key) && row.test_id !== null) {
        const correct = Number(row.correct_qs || 0);
        const wrong = Number(row.wrong_qs || 0);
        const skipped = Number(row.skipped_qs || 0);
        const totalQ = correct + wrong + skipped;
        mergedAttempts.push({
          attemptId: `db-${row.id}`,
          testId: String(row.test_id),
          testTitle: `Test #${row.test_id}`,
          examLabel: workspaces[0]?.examLabel || 'ExamBoost Test',
          workspaceKey: workspaces[0]?.workspaceKey || 'general',
          testType: 'Mock Test',
          totalQuestions: totalQ,
          maxMarks: totalQ * 4,
          score: Number(row.score || 0),
          accuracy: Number(row.accuracy || 0),
          correctCount: correct,
          incorrectCount: wrong,
          unattemptedCount: skipped,
          timeTakenSeconds: Number(row.time_spent_seconds || 0),
          completedAt: String(row.completed_at || new Date().toISOString()),
          responses: {},
        });
      }
    }

    mergedAttempts.sort(
      (a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
    );

    const notifications = generateGenuineNotifications(
      packages,
      workspaces,
      wsMeta.readNotifications || []
    );

    return NextResponse.json({
      success: true,
      isAdmin,
      profile: {
        id: user.id,
        fullName:
          profileRow?.full_name ||
          user.user_metadata?.full_name ||
          user.email?.split('@')[0] ||
          'Student',
        email: user.email || '',
        phone: profileRow?.phone || user.phone || '',
        state: profileRow?.state || profileRow?.state_option || '',
        preparationMode: profileRow?.preparation_mode || 'Online Self-Study',
        defaultLanguage: profileRow?.default_language || 'English',
        targetExam: profileRow?.target_exam || workspaces[0]?.examLabel || '',
        avatarUrl,
        createdAt: profileRow?.created_at || user.created_at || null,
      },
      packages,
      workspaces,
      hasAllAccess,
      attempts: mergedAttempts,
      bookmarks: wsMeta.bookmarks || [],
      inProgressTests: wsMeta.inProgressTests || {},
      customTests: wsMeta.customTests || [],
      notifications,
      supportTickets: wsMeta.supportTickets || [],
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to load workspace.' },
      { status: 500 }
    );
  }
}
