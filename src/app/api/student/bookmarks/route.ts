import { NextResponse } from 'next/server';
import {
  authenticateStudentRequest,
  saveWorkspaceMeta,
} from '@/lib/studentWorkspaceStore';
import type { SavedBookmarkItem } from '@/lib/studentEntitlements';

export const dynamic = 'force-dynamic';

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
    const item = body.bookmark as SavedBookmarkItem;
    if (!item || !item.questionKey || !item.questionText) {
      return NextResponse.json(
        { success: false, error: 'Valid bookmark payload is required.' },
        { status: 400 }
      );
    }

    let action: 'added' | 'removed' = 'added';
    const nextMeta = await saveWorkspaceMeta(auth.supabase, auth.user, (current) => {
      const existing = current.bookmarks || [];
      const exists = existing.some((b) => b.questionKey === item.questionKey);
      if (exists && body.toggle !== false) {
        action = 'removed';
        return {
          ...current,
          bookmarks: existing.filter((b) => b.questionKey !== item.questionKey),
        };
      }
      const nextItem: SavedBookmarkItem = {
        ...item,
        savedAt: item.savedAt || new Date().toISOString(),
      };
      return {
        ...current,
        bookmarks: [
          nextItem,
          ...existing.filter((b) => b.questionKey !== item.questionKey),
        ].slice(0, 150),
      };
    });

    return NextResponse.json({
      success: true,
      action,
      bookmarks: nextMeta.bookmarks || [],
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to update bookmark.' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  const auth = await authenticateStudentRequest(req);
  if (!auth.ok) {
    return NextResponse.json(
      { success: false, error: auth.error },
      { status: auth.status }
    );
  }

  const { searchParams } = new URL(req.url);
  const questionKey = searchParams.get('questionKey');
  if (!questionKey) {
    return NextResponse.json(
      { success: false, error: 'questionKey is required.' },
      { status: 400 }
    );
  }

  const nextMeta = await saveWorkspaceMeta(auth.supabase, auth.user, (current) => ({
    ...current,
    bookmarks: (current.bookmarks || []).filter(
      (b) => b.questionKey !== questionKey
    ),
  }));

  return NextResponse.json({
    success: true,
    bookmarks: nextMeta.bookmarks || [],
  });
}
