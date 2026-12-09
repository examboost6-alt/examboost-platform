"use client";

import React from "react";
import {
  AlertTriangle,
  Bell,
  CheckCheck,
  CheckCircle2,
  CreditCard,
  FileText,
} from "lucide-react";
import type { DashboardNotification } from "@/lib/studentEntitlements";
import { formatShortDate } from "../types";

interface NotificationsViewProps {
  notifications: DashboardNotification[];
  onMarkAllRead: () => Promise<void>;
}

export default function NotificationsView({
  notifications,
  onMarkAllRead,
}: NotificationsViewProps) {
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-block rounded-full bg-[#EAF4FF] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#102C63]">
            Notification Centre
          </span>
          <h2 className="mt-2 text-2xl font-black text-[#102C63] dark:text-white">
            Notifications &amp; Account Alerts
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Payment confirmations, workspace test availability, and validity alerts.
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            onClick={onMarkAllRead}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#102C63] px-4 py-2 text-xs font-bold text-white hover:bg-[#193F87]"
          >
            <CheckCheck className="h-4 w-4" />
            Mark All as Read ({unreadCount})
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <Bell className="mx-auto h-10 w-10 text-slate-400" />
          <p className="mt-3 text-sm font-extrabold text-[#102C63]">
            No Notifications Right Now
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Enrollment receipts, test announcements, and expiry reminders will show here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((n) => {
            const Icon =
              n.type === "payment"
                ? CreditCard
                : n.type === "expiry"
                  ? AlertTriangle
                  : FileText;
            return (
              <div
                key={n.id}
                className={`flex items-start gap-4 rounded-2xl border p-5 transition-colors ${
                  n.read
                    ? "border-slate-200 bg-white"
                    : "border-[#CFE2F9] bg-[#EAF4FF]/55"
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    n.type === "payment"
                      ? "bg-emerald-100 text-emerald-700"
                      : n.type === "expiry"
                        ? "bg-amber-100 text-amber-700"
                        : "bg-[#EAF4FF] text-[#102C63]"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-extrabold text-[#102C63]">{n.title}</h3>
                    <span className="text-[11px] font-semibold text-slate-400">
                      {formatShortDate(n.createdAt)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {n.message}
                  </p>
                </div>

                {!n.read && (
                  <span
                    className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#FF6B16]"
                    title="Unread"
                  />
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
