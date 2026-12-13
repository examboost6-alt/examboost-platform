import { NextResponse } from 'next/server';
import {
  authenticateStudentRequest,
  saveWorkspaceMeta,
} from '@/lib/studentWorkspaceStore';
import type {
  CustomTestRecord,
  SupportTicketRecord,
} from '@/lib/studentEntitlements';

export const dynamic = 'force-dynamic';

export async function PATCH(req: Request) {
  const auth = await authenticateStudentRequest(req);
  if (!auth.ok) {
    return NextResponse.json(
      { success: false, error: auth.error },
      { status: auth.status }
    );
  }

  try {
    const body = await req.json();
    const updates: Record<string, any> = {};
    if (typeof body.fullName === 'string' && body.fullName.trim()) {
      updates.full_name = body.fullName.trim();
    }
    if (typeof body.phone === 'string') {
      updates.phone = body.phone.trim();
    }
    if (typeof body.state === 'string') {
      updates.state = body.state.trim();
    }
    if (typeof body.preparationMode === 'string') {
      updates.preparation_mode = body.preparationMode.trim();
    }
    if (typeof body.defaultLanguage === 'string') {
      updates.default_language = body.defaultLanguage.trim();
    }
    if (typeof body.targetExam === 'string') {
      updates.target_exam = body.targetExam.trim();
    }
    if (typeof body.dob === 'string' && body.dob.trim()) {
      updates.dob = body.dob.trim();
    }
    if (typeof body.admissionCompleted === 'boolean') {
      updates.admission_completed = body.admissionCompleted;
    }

    if (Object.keys(updates).length > 0) {
      await auth.supabase
        .from('profiles')
        .upsert({ id: auth.user.id, email: auth.user.email, ...updates });

      const metaPatch: Record<string, any> = {};
      if (updates.full_name) metaPatch.full_name = updates.full_name;
      if (updates.target_exam) metaPatch.target_exam = updates.target_exam;
      if (typeof body.intentGoal === 'string' && body.intentGoal.trim()) {
        metaPatch.intent_goal = body.intentGoal.trim();
      }
      if (Object.keys(metaPatch).length > 0) {
        const curMeta = auth.user.user_metadata || {};
        await auth.supabase.auth.admin.updateUserById(auth.user.id, {
          user_metadata: { ...curMeta, ...metaPatch },
        });
      }
    } else if (typeof body.intentGoal === 'string' && body.intentGoal.trim()) {
      const curMeta = auth.user.user_metadata || {};
      await auth.supabase.auth.admin.updateUserById(auth.user.id, {
        user_metadata: { ...curMeta, intent_goal: body.intentGoal.trim() },
      });
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to update profile.' },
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
    const action = String(body.action || '');

    if (action === 'mark_notifications_read') {
      const ids: string[] = Array.isArray(body.notificationIds)
        ? body.notificationIds.map(String)
        : [];
      const nextMeta = await saveWorkspaceMeta(auth.supabase, auth.user, (cur) => ({
        ...cur,
        readNotifications: Array.from(
          new Set([...(cur.readNotifications || []), ...ids])
        ),
      }));
      return NextResponse.json({
        success: true,
        readNotifications: nextMeta.readNotifications || [],
      });
    }

    if (action === 'save_custom_test' && body.customTest) {
      const rec = body.customTest as CustomTestRecord;
      const nowMs = Date.now();
      const ONE_DAY_MS = 24 * 60 * 60 * 1000;
      const MAX_CREDITS_PER_CYCLE = 20;
      const MAX_PAPERS_PER_WINDOW = 2;

      let blockedCode: string | null = null;
      let blockedMessage = '';

      const nextMeta = await saveWorkspaceMeta(auth.supabase, auth.user, (cur) => {
        const existing = cur.customTests || [];
        if (existing.length >= MAX_CREDITS_PER_CYCLE) {
          blockedCode = 'CREDITS_EXHAUSTED';
          blockedMessage = 'All 20 AI custom test credits in your current plan have been used.';
          return cur;
        }
        const recentCount = existing.filter((t) => {
          const ts = new Date(t.createdAt).getTime();
          return Number.isFinite(ts) && nowMs - ts < ONE_DAY_MS;
        }).length;
        if (recentCount >= MAX_PAPERS_PER_WINDOW) {
          blockedCode = 'AI_GENERATOR_BUSY';
          blockedMessage = 'Your custom test queue is currently busy. Please try again shortly.';
          return cur;
        }
        const stamped: CustomTestRecord = {
          ...rec,
          createdAt: rec.createdAt || new Date(nowMs).toISOString(),
        };
        return {
          ...cur,
          customTests: [stamped, ...existing].slice(0, 30),
        };
      });

      if (blockedCode) {
        return NextResponse.json(
          { success: false, code: blockedCode, error: blockedMessage },
          { status: 429 }
        );
      }

      return NextResponse.json({
        success: true,
        customTests: nextMeta.customTests || [],
        creditsRemaining: Math.max(0, MAX_CREDITS_PER_CYCLE - (nextMeta.customTests || []).length),
      });
    }

    if (action === 'create_ticket') {
      const category = String(body.category || 'General Inquiry') as SupportTicketRecord['category'];
      const subject = String(body.subject || '').trim();
      const message = String(body.message || '').trim();

      if (!subject || !message) {
        return NextResponse.json(
          { success: false, error: 'Subject and message are required.' },
          { status: 400 }
        );
      }

      const ticket: SupportTicketRecord = {
        id: `TKT-${Date.now().toString().slice(-6)}`,
        category,
        subject,
        message,
        status: 'Submitted',
        createdAt: new Date().toISOString(),
      };

      const nextMeta = await saveWorkspaceMeta(auth.supabase, auth.user, (cur) => ({
        ...cur,
        supportTickets: [ticket, ...(cur.supportTickets || [])].slice(0, 25),
      }));

      return NextResponse.json({
        success: true,
        ticket,
        supportTickets: nextMeta.supportTickets || [],
      });
    }

    return NextResponse.json(
      { success: false, error: 'Unsupported action.' },
      { status: 400 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Action failed.' },
      { status: 500 }
    );
  }
}
