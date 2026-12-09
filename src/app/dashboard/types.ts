import type {
  CustomTestRecord,
  DashboardNotification,
  EntitledPackage,
  EntitledWorkspace,
  InProgressTestState,
  SavedBookmarkItem,
  StoredTestAttempt,
  SupportTicketRecord,
  WorkspaceKey,
} from "@/lib/studentEntitlements";

export type DashboardNavId =
  | "overview"
  | "series"
  | "mocks"
  | "pyqs"
  | "custom"
  | "analytics"
  | "history"
  | "bookmarks"
  | "notifications"
  | "profile"
  | "support";

export interface StudentProfileData {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  state: string;
  preparationMode: string;
  defaultLanguage: string;
  targetExam: string;
  avatarUrl: string | null;
  createdAt: string | null;
}

export interface StudentWorkspacePayload {
  isAdmin: boolean;
  profile: StudentProfileData;
  packages: EntitledPackage[];
  workspaces: EntitledWorkspace[];
  hasAllAccess: boolean;
  attempts: StoredTestAttempt[];
  bookmarks: SavedBookmarkItem[];
  inProgressTests: Record<string, InProgressTestState>;
  customTests: CustomTestRecord[];
  notifications: DashboardNotification[];
  supportTickets: SupportTicketRecord[];
}

export function formatDurationCompact(seconds: number): string {
  if (!seconds || seconds <= 0) return "0m";
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins < 60) return `${mins}m ${secs}s`;
  const hrs = Math.floor(mins / 60);
  const remMins = mins % 60;
  return `${hrs}h ${remMins}m`;
}

export function formatShortDate(iso: string | null | undefined): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function getAccentByWorkspace(key: WorkspaceKey): {
  primary: string;
  softBg: string;
  badgeText: string;
} {
  if (key === "neet") {
    return {
      primary: "#087C72",
      softBg: "bg-[#EAF7F4] dark:bg-[#087C72]/15",
      badgeText: "text-[#087C72] dark:text-[#7CE4D6]",
    };
  }
  return {
    primary: "#102C63",
    softBg: "bg-[#EAF4FF] dark:bg-[#102C63]/30",
    badgeText: "text-[#102C63] dark:text-sky-300",
  };
}
