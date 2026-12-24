import { NextResponse } from "next/server";
import {
  authenticateStudentRequest,
  extractWorkspaceMeta,
  saveWorkspaceMeta,
} from "@/lib/studentWorkspaceStore";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const auth = await authenticateStudentRequest(req);
  if (!auth.ok) {
    return NextResponse.json(
      { success: false, error: auth.error },
      { status: auth.status }
    );
  }

  const meta = extractWorkspaceMeta(auth.user) as any;
  return NextResponse.json({
    success: true,
    cpaState: meta.cpaState || {},
  });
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
    const patch = await req.json();
    if (!patch || typeof patch !== "object") {
      return NextResponse.json(
        { success: false, error: "Invalid CPA state payload." },
        { status: 400 }
      );
    }

    const nextMeta = (await saveWorkspaceMeta(auth.supabase, auth.user, (cur) => {
      const curAny = cur as any;
      const mergedCpaState = {
        ...(curAny.cpaState || {}),
        ...patch,
        updatedAt: new Date().toISOString(),
      };
      return {
        ...cur,
        cpaState: mergedCpaState,
      } as any;
    })) as any;

    return NextResponse.json({
      success: true,
      cpaState: nextMeta.cpaState || {},
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || "Failed to save CPA state." },
      { status: 500 }
    );
  }
}
