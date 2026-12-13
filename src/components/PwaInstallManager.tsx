"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Download, Laptop, Smartphone, CheckCircle2, X, Share } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

declare global {
  interface Window {
    __ebDeferredPrompt?: BeforeInstallPromptEvent | null;
    __ebAppInstalled?: boolean;
  }
}

export function PwaInstallBootstrap() {
  useEffect(() => {
    const checkStandalone = () => {
      const standalone =
        window.matchMedia("(display-mode: standalone)").matches ||
        (window.navigator as any).standalone === true;
      if (standalone) window.__ebAppInstalled = true;
    };
    checkStandalone();

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      window.__ebDeferredPrompt = e as BeforeInstallPromptEvent;
      window.dispatchEvent(new Event("eb-pwa-ready"));
    };

    const onInstalled = () => {
      window.__ebDeferredPrompt = null;
      window.__ebAppInstalled = true;
      window.dispatchEvent(new Event("eb-pwa-installed"));
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  return null;
}

export function usePwaInstall() {
  const [canNativePrompt, setCanNativePrompt] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [deviceKind, setDeviceKind] = useState<"ios" | "android" | "desktop">("desktop");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const ua = navigator.userAgent.toLowerCase();
    if (/iphone|ipad|ipod/.test(ua)) setDeviceKind("ios");
    else if (/android/.test(ua)) setDeviceKind("android");
    else setDeviceKind("desktop");

    const checkState = () => {
      const standalone =
        window.matchMedia("(display-mode: standalone)").matches ||
        (window.navigator as any).standalone === true ||
        Boolean(window.__ebAppInstalled);
      setIsInstalled(standalone);
      setCanNativePrompt(Boolean(window.__ebDeferredPrompt));
    };

    checkState();
    window.addEventListener("eb-pwa-ready", checkState);
    window.addEventListener("eb-pwa-installed", checkState);
    return () => {
      window.removeEventListener("eb-pwa-ready", checkState);
      window.removeEventListener("eb-pwa-installed", checkState);
    };
  }, []);

  const installApp = useCallback(async () => {
    if (isInstalled) return;
    const promptEvent = window.__ebDeferredPrompt;
    if (promptEvent) {
      try {
        await promptEvent.prompt();
        const choice = await promptEvent.userChoice;
        if (choice.outcome === "accepted") {
          window.__ebDeferredPrompt = null;
          window.__ebAppInstalled = true;
          setIsInstalled(true);
          setCanNativePrompt(false);
          return;
        }
      } catch {}
    }
    setShowGuide(true);
  }, [isInstalled]);

  return {
    canNativePrompt,
    isInstalled,
    showGuide,
    setShowGuide,
    deviceKind,
    installApp,
  };
}

export function InstallAppGuideModal({
  open,
  deviceKind,
  onClose,
}: {
  open: boolean;
  deviceKind: "ios" | "android" | "desktop";
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#081529]/70 backdrop-blur-xs"
    >
      <div className="relative w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-4 text-[#142B50] dark:text-white">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close app guide"
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#142B50] text-white flex items-center justify-center shrink-0">
            {deviceKind === "desktop" ? (
              <Laptop className="w-5 h-5 text-[#FF9B57]" />
            ) : (
              <Smartphone className="w-5 h-5 text-[#FF9B57]" />
            )}
          </div>
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#FF7014]">
              Standalone Student App
            </p>
            <h3 className="text-base font-extrabold">
              Install ExamBoost on Your {deviceKind === "desktop" ? "Laptop / PC" : "Phone"}
            </h3>
          </div>
        </div>

        {deviceKind === "ios" ? (
          <ol className="space-y-2.5 rounded-xl bg-[#F4F8FD] dark:bg-slate-800 p-4 text-xs font-medium text-slate-700 dark:text-slate-200">
            <li className="flex items-start gap-2">
              <span className="font-black text-[#142B50] dark:text-white">1.</span>
              <span>
                Tap the <Share className="inline w-3.5 h-3.5 text-[#164A83] mx-0.5" />{" "}
                <strong>Share</strong> button in Safari&apos;s bottom bar.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-black text-[#142B50] dark:text-white">2.</span>
              <span>
                Scroll down and select <strong>Add to Home Screen</strong>.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-black text-[#142B50] dark:text-white">3.</span>
              <span>Launch the <strong>ExamBoost</strong> icon from your Home Screen cleanly without browser bars.</span>
            </li>
          </ol>
        ) : deviceKind === "android" ? (
          <ol className="space-y-2.5 rounded-xl bg-[#F4F8FD] dark:bg-slate-800 p-4 text-xs font-medium text-slate-700 dark:text-slate-200">
            <li>
              <strong>1.</strong> Tap the browser menu (<strong>⋮</strong>) at the top-right corner of Chrome.
            </li>
            <li>
              <strong>2.</strong> Tap <strong>Install App</strong> or <strong>Add to Home screen</strong>.
            </li>
            <li>
              <strong>3.</strong> Confirm <strong>Install</strong> to open your Student Dashboard as a native mobile app.
            </li>
          </ol>
        ) : (
          <ol className="space-y-2.5 rounded-xl bg-[#F4F8FD] dark:bg-slate-800 p-4 text-xs font-medium text-slate-700 dark:text-slate-200">
            <li>
              <strong>1.</strong> Click the <strong>Install icon (⊕ / monitor)</strong> in the right side of your Chrome or Edge address bar.
            </li>
            <li>
              <strong>2.</strong> Or open browser menu (<strong>⋮</strong>) → <strong>Cast, save &amp; share</strong> → <strong>Install ExamBoost Student App</strong>.
            </li>
            <li>
              <strong>3.</strong> Pin to your Windows/Mac taskbar/dock to launch your test series directly as a standalone desktop app.
            </li>
          </ol>
        )}

        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 rounded-xl bg-[#142B50] hover:bg-[#164A83] text-white text-xs font-extrabold"
        >
          Got It
        </button>
      </div>
    </div>
  );
}

export function InstallAppInlineButton({
  className = "",
  label = "Install Student App (Laptop / Phone)",
}: {
  className?: string;
  label?: string;
}) {
  const { isInstalled, showGuide, setShowGuide, deviceKind, installApp } = usePwaInstall();

  if (isInstalled) {
    return (
      <div className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-[#ECFDF5] px-3 py-2 text-xs font-extrabold text-emerald-800">
        <CheckCircle2 className="h-4 w-4 shrink-0" />
        <span>Installed App Mode Active</span>
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={installApp}
        className={
          className ||
          "inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#164A83]/25 bg-[#E8F2FC] px-4 py-2.5 text-xs font-extrabold text-[#142B50] transition-colors hover:bg-[#DCEEFF]"
        }
      >
        <Download className="h-4 w-4 shrink-0 text-[#FF7014]" />
        <span>{label}</span>
      </button>
      <InstallAppGuideModal
        open={showGuide}
        deviceKind={deviceKind}
        onClose={() => setShowGuide(false)}
      />
    </>
  );
}
