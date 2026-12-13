import { NextResponse } from 'next/server';
import {
  authenticateStudentRequest,
  extractWorkspaceMeta,
  isTestAuthorizedForStudent,
} from '@/lib/studentWorkspaceStore';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const testId = searchParams.get('testId') || '';

  if (!testId) {
    return NextResponse.json(
      { success: false, authorized: false, error: 'Missing testId.' },
      { status: 400 }
    );
  }

  // Known free trials can run even without login session
  const isKnownFree =
    testId === 'mock-eng-1-test-1' ||
    testId === 'mock-eng-2-test-1' ||
    testId === 'mock-eng-2-test-2' ||
    testId === 'mock-eng-2-test-3' ||
    testId === 'mock-eng-basic-test-1' ||
    testId === 'mock-eng-premium-test-1' ||
    testId === 'mock-eng-elite-test-1' ||
    testId === 'mock-eng-main-basic-test-1' ||
    testId === 'mock-eng-main-premium-test-1' ||
    testId === 'mock-eng-main-elite-test-1' ||
    testId === 'mock-eng-adv-basic-test-1' ||
    testId === 'mock-eng-adv-premium-test-1' ||
    testId === 'mock-eng-adv-elite-test-1' ||
    testId === 'mock-med-1-test-1' ||
    testId === 'mock-cpa-1-test-1' ||
    testId === 'mock-cpa-basic-test-1' ||
    testId === 'mock-cpa-premium-test-1' ||
    testId === 'mock-cpa-elite-test-1' ||
    testId.includes('daily-challenge');

  const auth = await authenticateStudentRequest(req);
  if (!auth.ok) {
    if (isKnownFree) {
      return NextResponse.json({
        success: true,
        authorized: true,
        isFreeTest: true,
        resumeState: null,
      });
    }
    return NextResponse.json(
      {
        success: false,
        authorized: false,
        error: 'Please sign in with an enrolled student account to access this examination.',
      },
      { status: 401 }
    );
  }

  const { user, supabase } = auth;
  try {
    const check = await isTestAuthorizedForStudent(supabase, user.id, testId);
    if (!check.authorized) {
      return NextResponse.json(
        {
          success: false,
          authorized: false,
          error: check.reason || 'Access denied for unpurchased or expired test series.',
        },
        { status: 403 }
      );
    }

    const wsMeta = extractWorkspaceMeta(user);
    const resumeState = wsMeta.inProgressTests?.[testId] || null;

    return NextResponse.json({
      success: true,
      authorized: true,
      isFreeTest: Boolean(check.isFreeTest),
      resumeState,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, authorized: false, error: err?.message || 'Verification failed.' },
      { status: 500 }
    );
  }
}
