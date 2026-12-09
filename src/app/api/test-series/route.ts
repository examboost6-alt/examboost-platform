import { NextResponse } from 'next/server';
import { fetchLiveTestSeriesCatalog } from '@/lib/testSeriesCatalog';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const catalog = await fetchLiveTestSeriesCatalog();
    return NextResponse.json({
      success: true,
      ...catalog,
    });
  } catch (err: any) {
    console.error('Error loading test series catalog:', err);
    return NextResponse.json(
      {
        success: false,
        error: err?.message || 'Unable to load test series catalog.',
        products: [],
        hasPopularityData: false,
      },
      { status: 500 }
    );
  }
}
