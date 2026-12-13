import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import crypto from 'crypto';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const INDIAN_STATE_CODES: Record<string, string> = {
  AN: 'Andaman and Nicobar Islands',
  AP: 'Andhra Pradesh',
  AR: 'Arunachal Pradesh',
  AS: 'Assam',
  BR: 'Bihar',
  CH: 'Chandigarh',
  CT: 'Chhattisgarh',
  CG: 'Chhattisgarh',
  DN: 'Dadra and Nagar Haveli and Daman and Diu',
  DD: 'Dadra and Nagar Haveli and Daman and Diu',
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
  LD: 'Lakshadweep',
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

const COUNTRY_NAMES: Record<string, string> = {
  IN: 'India',
  US: 'United States',
  GB: 'United Kingdom',
  AE: 'United Arab Emirates',
  CA: 'Canada',
  AU: 'Australia',
  SG: 'Singapore',
  SA: 'Saudi Arabia',
  DE: 'Germany',
  NP: 'Nepal',
  BD: 'Bangladesh',
};

function isPrivateOrLocalIp(ip: string | null): boolean {
  if (!ip) return true;
  const clean = ip.trim().toLowerCase();
  return (
    clean === '::1' ||
    clean === '127.0.0.1' ||
    clean.startsWith('10.') ||
    clean.startsWith('192.168.') ||
    clean.startsWith('172.16.') ||
    clean.startsWith('::ffff:127.') ||
    clean.startsWith('fc') ||
    clean.startsWith('fd')
  );
}

const regionDisplayNames = new Intl.DisplayNames(['en'], { type: 'region' });

function normalizeCountry(raw: string): string {
  const clean = raw.trim();
  if (!clean || clean === 'Unknown') return 'Unknown';
  const upper = clean.toUpperCase();
  if (COUNTRY_NAMES[upper]) return COUNTRY_NAMES[upper];
  if (/^[A-Z]{2}$/.test(upper)) {
    try {
      return regionDisplayNames.of(upper) || clean;
    } catch {
      return clean;
    }
  }
  return clean;
}

function normalizeState(rawRegion: string, countryName: string): string {
  const clean = rawRegion.trim();
  if (!clean || clean === 'Unknown') return 'Unknown';
  const upper = clean.toUpperCase();
  if (countryName === 'India' && INDIAN_STATE_CODES[upper]) {
    return INDIAN_STATE_CODES[upper];
  }
  return clean;
}

function parseCookieValue(cookieHeader: string | null, name: string): string | null {
  if (!cookieHeader) return null;
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  return match ? decodeURIComponent(match[1]) : null;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      path,
      device_type,
      browser,
      os,
      device_model,
      screen,
      user_id,
      visitor_id,
      client_tz,
    } = body;

    if (!path) {
      return NextResponse.json({ error: 'Path is required' }, { status: 400 });
    }

    // 1. Authenticated user check — NEVER trust raw client user_id blindly
    const authHeader = req.headers.get('authorization');
    let userId: string | null = null;
    if (authHeader?.startsWith('Bearer ')) {
      const token = authHeader.slice(7).trim();
      if (token) {
        const { data: userRes, error: uErr } = await supabase.auth.getUser(token);
        if (!uErr && userRes?.user?.id) {
          userId = userRes.user.id;
        }
      }
    }

    // 2. Client IP & Cookie-backed Visitor ID
    const forwarded = req.headers.get('x-forwarded-for') || '';
    const rawIp =
      req.headers.get('x-real-ip') ||
      (forwarded ? forwarded.split(',')[0].trim() : '') ||
      '';
    const isLocal = isPrivateOrLocalIp(rawIp);

    const cookieVid = parseCookieValue(req.headers.get('cookie'), 'eb_vid');
    const resolvedVid = String(cookieVid || visitor_id || '').trim() || crypto.randomBytes(8).toString('hex');

    // 3. Server-Side Geo (City, State, Country)
    let city = 'Unknown';
    let country = 'Unknown';
    let region = 'Unknown';

    const vercelCity = req.headers.get('x-vercel-ip-city');
    const vercelCountry = req.headers.get('x-vercel-ip-country');
    const vercelRegion = req.headers.get('x-vercel-ip-country-region');

    if (vercelCountry) country = normalizeCountry(decodeURIComponent(vercelCountry));
    if (vercelCity) city = decodeURIComponent(vercelCity);
    if (vercelRegion) region = normalizeState(decodeURIComponent(vercelRegion), country);

    // If state, city, or country is still missing (or local dev), resolve via ip-api.com
    if (city === 'Unknown' || region === 'Unknown' || country === 'Unknown') {
      try {
        const endpoint = isLocal
          ? 'http://ip-api.com/json/?fields=status,country,regionName,city'
          : `http://ip-api.com/json/${encodeURIComponent(rawIp)}?fields=status,country,regionName,city`;
        const controller = new AbortController();
        const t = setTimeout(() => controller.abort(), 2500);
        const geoRes = await fetch(endpoint, { cache: 'no-store', signal: controller.signal });
        clearTimeout(t);
        if (geoRes.ok) {
          const geoData = await geoRes.json();
          if (geoData.status === 'success') {
            if (geoData.country && country === 'Unknown') country = normalizeCountry(geoData.country);
            if (geoData.regionName && region === 'Unknown') region = normalizeState(geoData.regionName, country);
            if (geoData.city && city === 'Unknown') city = geoData.city;
          }
        }
      } catch {
        // Fallback below
      }
    }

    // Timezone fallback only if Geo API failed
    if (country === 'Unknown' && client_tz) {
      if (client_tz === 'Asia/Kolkata' || client_tz === 'Asia/Calcutta') {
        country = 'India';
      } else {
        const parts = String(client_tz).split('/');
        if (parts.length >= 2 && city === 'Unknown') {
          city = parts[parts.length - 1].replace(/_/g, ' ');
        }
      }
    }

    // 4. Deterministic Device Signature (groups same physical device across tabs/incognito/reloads)
    const osFamily = String(os || 'Other').split(' ')[0].toLowerCase();
    const devTypeNorm = String(device_type || 'Desktop').toLowerCase();
    const ipBasis = !isLocal && rawIp ? rawIp : `local-${osFamily}-${devTypeNorm}`;
    const deviceHash = crypto
      .createHash('sha256')
      .update(`${ipBasis}|${osFamily}|${devTypeNorm}|${screen || ''}`)
      .digest('hex')
      .slice(0, 12);

    const safeModel = String(device_model || '').replace(/\|/g, ' ').trim();
    const storableRegion = `${region}|visitor_${resolvedVid}|dev_${deviceHash}${safeModel ? `|${safeModel}` : ''}`;

    const insertPayload = {
      path,
      device_type: device_type || 'Desktop',
      browser: browser || 'Other',
      os: os || 'Other',
      city,
      region: storableRegion,
      country,
      user_id: userId,
    };

    let { error } = await supabase.from('page_views').insert(insertPayload);

    // Extra safety: if user_id FK constraint (23503) ever fails due to concurrent account deletion, record as anonymous visit
    if (error && error.code === '23503' && userId !== null) {
      const retry = await supabase.from('page_views').insert({
        ...insertPayload,
        user_id: null,
      });
      error = retry.error;
    }

    if (error) {
      console.error('Supabase track error:', error);
    }

    const res = NextResponse.json({ success: true });
    if (!cookieVid && resolvedVid) {
      res.cookies.set('eb_vid', resolvedVid, {
        httpOnly: false,
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 365,
      });
    }
    return res;
  } catch (error) {
    console.error('Analytics track API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
