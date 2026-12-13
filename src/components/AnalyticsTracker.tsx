'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { getSupabaseClient } from '@/lib/supabaseClient';
import { UAParser } from 'ua-parser-js';

function getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

function setCookie(name: string, value: string, days = 365) {
  if (typeof document === 'undefined') return;
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
}

function getOrCreateVisitorId(): string {
  if (typeof window === 'undefined') return 'unknown-visitor';
  const fromCookie = getCookie('eb_vid');
  const fromStorage = localStorage.getItem('examboost_visitor_id');
  let visitorId = fromCookie || fromStorage;
  if (!visitorId) {
    visitorId =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID().replace(/-/g, '').slice(0, 16)
        : Math.random().toString(36).substring(2, 10) +
          Math.random().toString(36).substring(2, 10);
  }
  if (fromStorage !== visitorId) localStorage.setItem('examboost_visitor_id', visitorId);
  if (fromCookie !== visitorId) setCookie('eb_vid', visitorId, 365);
  return visitorId;
}

async function detectDeviceInfo() {
  const parser = new UAParser();
  const result = parser.getResult();

  let deviceType = result.device.type
    ? result.device.type.charAt(0).toUpperCase() + result.device.type.slice(1)
    : 'Desktop';

  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  if (deviceType === 'Desktop' && /Mobi|Android.*Mobile|iPhone/i.test(ua)) {
    deviceType = 'Mobile';
  } else if (deviceType === 'Desktop' && /iPad|Tablet|Android(?!.*Mobile)/i.test(ua)) {
    deviceType = 'Tablet';
  }

  let browser = result.browser.name
    ? `${result.browser.name} ${result.browser.version?.split('.')[0] || ''}`.trim()
    : 'Other';
  if (/Edg\//i.test(ua) && !browser.startsWith('Edge')) {
    const m = ua.match(/Edg\/(\d+)/i);
    browser = `Edge ${m?.[1] || ''}`.trim();
  }

  let os = result.os.name
    ? `${result.os.name} ${result.os.version || ''}`.trim()
    : 'Other';

  // Use User-Agent Client Hints when available to distinguish Windows 11 & exact mobile model
  let deviceModel = [result.device.vendor, result.device.model].filter(Boolean).join(' ').trim();
  try {
    const navAny = navigator as any;
    if (navAny?.userAgentData) {
      if (navAny.userAgentData.mobile && deviceType === 'Desktop') {
        deviceType = 'Mobile';
      }
      const hints = await navAny.userAgentData.getHighEntropyValues([
        'platform',
        'platformVersion',
        'model',
      ]);
      if (hints?.platform === 'Windows' && hints?.platformVersion) {
        const major = parseInt(String(hints.platformVersion).split('.')[0], 10);
        if (Number.isFinite(major) && major >= 13) {
          os = 'Windows 11';
        } else if (Number.isFinite(major) && major >= 1) {
          os = 'Windows 10';
        }
      } else if (hints?.platform && hints?.platformVersion) {
        const ver = String(hints.platformVersion).split('.')[0];
        if (ver && ver !== '0') os = `${hints.platform} ${ver}`;
      }
      if (hints?.model && !deviceModel) {
        deviceModel = String(hints.model);
      }
    }
  } catch {
    // Ignore high-entropy hint denial
  }

  if (!deviceModel) {
    if (deviceType === 'Desktop') {
      deviceModel = os.startsWith('Mac') ? 'Mac' : os.startsWith('Linux') ? 'Linux PC' : 'PC / Laptop';
    } else {
      deviceModel = deviceType;
    }
  }

  const screenRes =
    typeof window !== 'undefined' && window.screen
      ? `${window.screen.width}x${window.screen.height}`
      : '';

  return { deviceType, browser, os, deviceModel, screenRes };
}

export default function AnalyticsTracker() {
  const pathname = usePathname();
  const lastTrackedRef = useRef<{ path: string; ts: number } | null>(null);

  useEffect(() => {
    if (!pathname || pathname.startsWith('/admin')) return;

    const now = Date.now();
    if (
      lastTrackedRef.current &&
      lastTrackedRef.current.path === pathname &&
      now - lastTrackedRef.current.ts < 1500
    ) {
      return;
    }

    const timer = setTimeout(async () => {
      try {
        lastTrackedRef.current = { path: pathname, ts: Date.now() };
        const { deviceType, browser, os, deviceModel, screenRes } = await detectDeviceInfo();

        let userId: string | null = null;
        let accessToken: string | null = null;
        try {
          const supabase = getSupabaseClient();
          if (supabase) {
            const { data } = await supabase.auth.getSession();
            if (data?.session?.access_token) {
              const { data: userRes, error: uErr } = await supabase.auth.getUser();
              if (!uErr && userRes?.user) {
                userId = userRes.user.id;
                accessToken = data.session.access_token;
              } else {
                await supabase.auth.signOut({ scope: 'local' }).catch(() => {});
              }
            }
          }
        } catch {
          // silently handle
        }

        const visitorId = getOrCreateVisitorId();
        const headers: Record<string, string> = { 'Content-Type': 'application/json' };
        if (accessToken) headers.Authorization = `Bearer ${accessToken}`;

        await fetch('/api/analytics/track', {
          method: 'POST',
          headers,
          body: JSON.stringify({
            path: pathname,
            device_type: deviceType,
            browser,
            os,
            device_model: deviceModel,
            screen: screenRes,
            user_id: userId,
            visitor_id: visitorId,
            client_tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
          }),
        });
      } catch (err) {
        console.error('Failed to track analytics:', err);
      }
    }, 600);

    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}
