import {
  Award,
  BookOpen,
  BookOpenCheck,
  Bot,
  Briefcase,
  Building2,
  Cloud,
  Compass,
  Globe,
  GraduationCap,
  Handshake,
  HeartPulse,
  KeyRound,
  Layers,
  LockKeyhole,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  Scale,
  SearchCheck,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Terminal,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export const ICON_OPTIONS: Array<{ value: string; label: string; Icon: LucideIcon }> = [
  { value: "compass", label: "Compass (Strategy / Vision)", Icon: Compass },
  { value: "target", label: "Target (Mission / Goal)", Icon: Target },
  { value: "shield-check", label: "Shield Check (Security / Trust)", Icon: ShieldCheck },
  { value: "users", label: "Users (Governance / Talent)", Icon: Users },
  { value: "workflow", label: "Workflow (Lifecycle / Automation)", Icon: Workflow },
  { value: "lock-keyhole", label: "Lock (Access / SSO / MFA)", Icon: LockKeyhole },
  { value: "key-round", label: "Key (Privileged Access / PAM)", Icon: KeyRound },
  { value: "bot", label: "Bot / AI (Agentic AI for IAM)", Icon: Bot },
  { value: "sparkles", label: "Sparkles (Innovation)", Icon: Sparkles },
  { value: "search-check", label: "Search Check (Discovery / Audit)", Icon: SearchCheck },
  { value: "layers", label: "Layers (Architecture)", Icon: Layers },
  { value: "book-open-check", label: "Book Check (Handover / Guides)", Icon: BookOpenCheck },
  { value: "book-open", label: "Book Open (Publications)", Icon: BookOpen },
  { value: "graduation-cap", label: "Graduation Cap (Training / Mentorship)", Icon: GraduationCap },
  { value: "briefcase", label: "Briefcase (Career / Coaching)", Icon: Briefcase },
  { value: "handshake", label: "Handshake (Partnerships)", Icon: Handshake },
  { value: "scale", label: "Scale (Scope / Ethics)", Icon: Scale },
  { value: "refresh-cw", label: "Refresh (Quality / Continuous)", Icon: RefreshCw },
  { value: "award", label: "Award (Milestone / 1,000+ Sold)", Icon: Award },
  { value: "globe", label: "Globe (International / Worldwide)", Icon: Globe },
  { value: "building-2", label: "Enterprise / Finance", Icon: Building2 },
  { value: "cloud", label: "Cloud Infrastructure", Icon: Cloud },
  { value: "heart-pulse", label: "Healthcare", Icon: HeartPulse },
  { value: "terminal", label: "Terminal (Hands-on Labs)", Icon: Terminal },
  { value: "shield-alert", label: "Shield Alert (Risk)", Icon: ShieldAlert },
  { value: "star", label: "Star (Rating)", Icon: Star },
  { value: "mail", label: "Mail (Email)", Icon: Mail },
  { value: "phone", label: "Phone (Telephone)", Icon: Phone },
  { value: "message-circle", label: "Message (WhatsApp / Chat)", Icon: MessageCircle },
];

const ICON_MAP = new Map<string, LucideIcon>(
  ICON_OPTIONS.map((entry) => [entry.value, entry.Icon])
);

export function resolveIcon(rawName: unknown, fallback: LucideIcon): LucideIcon {
  if (typeof rawName !== "string") return fallback;
  const key = rawName.trim().toLowerCase();
  return ICON_MAP.get(key) || fallback;
}
