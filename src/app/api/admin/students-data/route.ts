import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';
export const revalidate = 0;
export const fetchCache = 'force-no-store';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const STATE_CODE_MAP: Record<string, string> = {
  AN: 'Andaman and Nicobar Islands',
  AP: 'Andhra Pradesh',
  AR: 'Arunachal Pradesh',
  AS: 'Assam',
  BR: 'Bihar',
  CH: 'Chandigarh',
  CT: 'Chhattisgarh',
  CG: 'Chhattisgarh',
  DL: 'Delhi',
  GA: 'Goa',
  GJ: 'Gujarat',
  HR: 'Haryana',
  HP: 'Himachal Pradesh',
  JK: 'Jammu and Kashmir',
  JH: 'Jharkhand',
  KA: 'Karnataka',
  KL: 'Kerala',
  LA: 'Ladakh',
  MP: 'Madhya Pradesh',
  MH: 'Maharashtra',
  MN: 'Manipur',
  ML: 'Meghalaya',
  MZ: 'Mizoram',
  NL: 'Nagaland',
  OR: 'Odisha',
  OD: 'Odisha',
  PY: 'Puducherry',
  PB: 'Punjab',
  RJ: 'Rajasthan',
  SK: 'Sikkim',
  TN: 'Tamil Nadu',
  TG: 'Telangana',
  TS: 'Telangana',
  TR: 'Tripura',
  UP: 'Uttar Pradesh',
  UT: 'Uttarakhand',
  UK: 'Uttarakhand',
  WB: 'West Bengal',
};

const COUNTRY_CODE_MAP: Record<string, string> = {
  IN: 'India',
  US: 'United States',
  GB: 'United Kingdom',
  AE: 'United Arab Emirates',
  CA: 'Canada',
  AU: 'Australia',
  SG: 'Singapore',
};

const regionDisplayNames = new Intl.DisplayNames(['en'], { type: 'region' });

const US_STATE_CODES: Record<string, string> = {
  CA: 'California',
  NY: 'New York',
  TX: 'Texas',
  FL: 'Florida',
  WA: 'Washington',
  IL: 'Illinois',
  VA: 'Virginia',
  NJ: 'New Jersey',
  MA: 'Massachusetts',
  OR: 'Oregon',
};

function cleanCountry(raw: string | null | undefined): string {
  const s = String(raw || '').trim();
  if (!s || s === 'Unknown' || s === 'Asia') return 'Unknown';
  const upper = s.toUpperCase();
  if (COUNTRY_CODE_MAP[upper]) return COUNTRY_CODE_MAP[upper];
  if (/^[A-Z]{2}$/.test(upper)) {
    try {
      return regionDisplayNames.of(upper) || s;
    } catch {
      return s;
    }
  }
  return s;
}

function cleanState(raw: string | null | undefined, country: string): string {
  const s = String(raw || '').trim();
  if (!s || s === 'Unknown') return 'Unknown';
  const upper = s.toUpperCase();
  if ((country === 'India' || country === 'Unknown') && STATE_CODE_MAP[upper]) {
    return STATE_CODE_MAP[upper];
  }
  if ((country === 'United States' || country === 'US') && US_STATE_CODES[upper]) {
    return US_STATE_CODES[upper];
  }
  return s;
}

function cleanCity(raw: string | null | undefined): string {
  const s = String(raw || '').trim();
  if (!s || s === 'Unknown' || s === 'Calcutta') return s === 'Calcutta' ? 'Kolkata' : 'Unknown';
  return s;
}

function parseRegionField(regionRaw: string | null | undefined) {
  const parts = String(regionRaw || '').split('|');
  const rawState = parts[0] || 'Unknown';
  let visitorId: string | null = null;
  let deviceHash: string | null = null;
  let deviceModel: string | null = null;

  for (const part of parts.slice(1)) {
    if (part.startsWith('visitor_')) {
      visitorId = part.replace(/^visitor_/, '').trim() || null;
    } else if (part.startsWith('dev_')) {
      deviceHash = part.replace(/^dev_/, '').trim() || null;
    } else if (part.trim()) {
      deviceModel = part.trim();
    }
  }
  return { rawState, visitorId, deviceHash, deviceModel };
}

export async function GET() {
  try {
    const [
      { data: profiles, error: pError },
      viewsBatch1,
      viewsBatch2,
      viewsBatch3,
      { data: purchaseRows },
      { data: seriesRows },
    ] = await Promise.all([
      supabaseAdmin
        .from('profiles')
        .select('id, full_name, phone, dob, state, target_exam, preparation_mode, admission_completed, photo_path, created_at')
        .order('created_at', { ascending: false })
        .limit(1000),
      supabaseAdmin
        .from('page_views')
        .select('id, path, created_at, city, country, region, os, browser, device_type, user_id')
        .order('created_at', { ascending: false })
        .range(0, 999),
      supabaseAdmin
        .from('page_views')
        .select('id, path, created_at, city, country, region, os, browser, device_type, user_id')
        .order('created_at', { ascending: false })
        .range(1000, 1999),
      supabaseAdmin
        .from('page_views')
        .select('id, path, created_at, city, country, region, os, browser, device_type, user_id')
        .order('created_at', { ascending: false })
        .range(2000, 2999),
      supabaseAdmin
        .from('purchases')
        .select('user_id, series_id, amount, status')
        .eq('status', 'success'),
      supabaseAdmin.from('test_series').select('id, title'),
    ]);

    if (pError) throw pError;
    if (viewsBatch1.error) throw viewsBatch1.error;

    const allViews = [
      ...(viewsBatch1.data || []),
      ...(viewsBatch2.data || []),
      ...(viewsBatch3.data || []),
    ];

    // Pass 1: Build bridge map visitorId -> deviceHash so the same physical device stays unified
    const visitorToDeviceHash = new Map<string, string>();
    for (const pv of allViews) {
      if (pv.user_id) continue;
      const { visitorId, deviceHash } = parseRegionField(pv.region);
      if (visitorId && deviceHash && !visitorToDeviceHash.has(visitorId)) {
        visitorToDeviceHash.set(visitorId, deviceHash);
      }
    }

    // Pass 2: Aggregate anonymous device profiles + registered user view stats
    const anonymousMap: Record<string, any> = {};
    const profileViewMap: Record<string, number> = {};
    const profileLastActiveMap: Record<string, string> = {};

    for (const pv of allViews) {
      if (pv.user_id) {
        profileViewMap[pv.user_id] = (profileViewMap[pv.user_id] || 0) + 1;
        if (!profileLastActiveMap[pv.user_id]) {
          profileLastActiveMap[pv.user_id] = pv.created_at;
        }
        continue;
      }

      const { rawState, visitorId, deviceHash, deviceModel } = parseRegionField(pv.region);
      const country = cleanCountry(pv.country);
      const state = cleanState(rawState, country);
      const city = cleanCity(pv.city);
      const deviceType = pv.device_type || 'Desktop';
      const os = pv.os || 'Other';
      const browser = pv.browser || 'Other';
      const osFamily = os.split(' ')[0] || 'Other';
      const browserFamily = browser.split(' ')[0] || 'Other';

      const isBot = /headless|bot|crawler|spider|lighthouse/i.test(`${browser} ${os}`);
      const bridgedHash = deviceHash || (visitorId ? visitorToDeviceHash.get(visitorId) : null);

      const canonicalKey = isBot
        ? `Bot-${city}-${state}-${browserFamily}`.replace(/\s+/g, '_')
        : bridgedHash
          ? `Device-${bridgedHash.substring(0, 10).toUpperCase()}`
          : visitorId
            ? `Guest-${visitorId.substring(0, 10)}`
            : `Device-${city}-${state}-${osFamily}-${browserFamily}-${deviceType}`.replace(/\s+/g, '_');

      if (!anonymousMap[canonicalKey]) {
        anonymousMap[canonicalKey] = {
          fingerprint: canonicalKey,
          city,
          state,
          country: country === 'Unknown' && state !== 'Unknown' && Object.values(STATE_CODE_MAP).includes(state) ? 'India' : country,
          os,
          browser,
          device_type: deviceType,
          device_model: isBot ? 'Automated Bot' : deviceModel || (deviceType === 'Desktop' ? 'PC / Laptop' : deviceType),
          isBot,
          views: 0,
          firstSeen: pv.created_at,
          lastActive: pv.created_at,
          paths: [] as { path: string; timestamp: string }[],
          uniquePathSet: new Set<string>(),
        };
      }

      const entry = anonymousMap[canonicalKey];
      entry.views += 1;
      entry.paths.push({ path: pv.path || '/', timestamp: pv.created_at });
      entry.uniquePathSet.add(pv.path || '/');

      // Prefer non-Unknown location and newest OS/browser/model
      if (entry.city === 'Unknown' && city !== 'Unknown') entry.city = city;
      if (entry.state === 'Unknown' && state !== 'Unknown') entry.state = state;
      if (entry.country === 'Unknown' && country !== 'Unknown') entry.country = country;
      if (entry.country === 'Unknown' && entry.state !== 'Unknown' && Object.values(STATE_CODE_MAP).includes(entry.state)) {
        entry.country = 'India';
      }
      if (deviceModel && (entry.device_model === 'PC / Laptop' || entry.device_model === entry.device_type)) {
        entry.device_model = deviceModel;
      }

      if (new Date(pv.created_at).getTime() > new Date(entry.lastActive).getTime()) {
        entry.lastActive = pv.created_at;
        if (os !== 'Other') entry.os = os;
        if (browser !== 'Other') entry.browser = browser;
        if (deviceType) entry.device_type = deviceType;
      }
      if (new Date(pv.created_at).getTime() < new Date(entry.firstSeen).getTime()) {
        entry.firstSeen = pv.created_at;
      }
    }

    const anonymousVisitors = Object.values(anonymousMap)
      .map((v: any) => {
        v.paths.sort(
          (a: any, b: any) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
        );

        // Count distinct visit sessions (gap > 30 mins = new visit)
        let sessionCount = 1;
        for (let i = 1; i < v.paths.length; i++) {
          const prevTs = new Date(v.paths[i - 1].timestamp).getTime();
          const currTs = new Date(v.paths[i].timestamp).getTime();
          if (prevTs - currTs > 30 * 60 * 1000) {
            sessionCount++;
          }
        }

        const uniquePages = v.uniquePathSet.size;
        const latestPath = v.paths[0]?.path || '/';
        delete v.uniquePathSet;

        return {
          ...v,
          uniquePages,
          visitCount: sessionCount,
          latestPath,
        };
      })
      .sort((a: any, b: any) => new Date(b.lastActive).getTime() - new Date(a.lastActive).getTime());

    const seriesTitleMap: Record<number, string> = {};
    (seriesRows || []).forEach((s: any) => {
      seriesTitleMap[Number(s.id)] = s.title;
    });

    const purchaseMap: Record<string, { titles: string[]; totalSpent: number }> = {};
    (purchaseRows || []).forEach((p: any) => {
      if (!purchaseMap[p.user_id]) {
        purchaseMap[p.user_id] = { titles: [], totalSpent: 0 };
      }
      const sid = Number(p.series_id);
      const label = sid === 0 ? 'All-Access Pass' : seriesTitleMap[sid] || `Series #${sid}`;
      if (!purchaseMap[p.user_id].titles.includes(label)) {
        purchaseMap[p.user_id].titles.push(label);
      }
      purchaseMap[p.user_id].totalSpent += Number(p.amount || 0);
    });

    const enrichedProfiles = (profiles || []).map((p: any) => ({
      ...p,
      total_visits: profileViewMap[p.id] || 0,
      last_active: profileLastActiveMap[p.id] || null,
      purchased_plans: purchaseMap[p.id]?.titles || [],
      total_spent: purchaseMap[p.id]?.totalSpent || 0,
    }));

    return NextResponse.json({
      success: true,
      profiles: enrichedProfiles,
      anonymousVisitors,
      totalPageViews: allViews.length,
    });
  } catch (e: any) {
    console.error('Error fetching students data:', e);
    return NextResponse.json({ success: false, error: e.message }, { status: 500 });
  }
}
