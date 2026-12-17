import {
  Activity,
  AlertTriangle,
  Archive,
  BarChart3,
  Bell,
  BookOpen,
  Bot,
  Box,
  Briefcase,
  Building2,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Clock,
  Cpu,
  CreditCard,
  Crosshair,
  DollarSign,
  Eye,
  FileText,
  Fingerprint,
  FlaskConical,
  Gavel,
  Globe,
  Headphones,
  Key,
  LayoutDashboard,
  Link2,
  Lock,
  PenTool,
  RefreshCw,
  Scale,
  Search,
  Settings,
  Shield,
  ShieldCheck,
  ShoppingCart,
  Tag,
  TrendingUp,
  Truck,
  User,
  Users,
  Warehouse,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface PlatformNavItem {
  id: string;
  labelKey: string;
  icon: LucideIcon;
}

export interface PlatformNavSection {
  id: string;
  labelKey: string;
  items: PlatformNavItem[];
}

export const PLATFORM_NAV: PlatformNavSection[] = [
  {
    id: "dashboard",
    labelKey: "dashboard",
    items: [
      { id: "dashboard", labelKey: "dashboard", icon: LayoutDashboard },
      { id: "kpi", labelKey: "kpi", icon: BarChart3 },
      { id: "alerts", labelKey: "alerts", icon: Bell },
      { id: "pending", labelKey: "pending", icon: Clock },
      { id: "expo", labelKey: "console.navExpo", icon: CalendarDays },
    ],
  },
  {
    id: "customers",
    labelKey: "customers",
    items: [
      { id: "customers", labelKey: "customers", icon: Users },
      { id: "companies", labelKey: "companies", icon: Building2 },
      { id: "suppliers", labelKey: "suppliers", icon: Truck },
      { id: "labs", labelKey: "labs", icon: FlaskConical },
    ],
  },
  {
    id: "kyc-kyb",
    labelKey: "console.kycKyb",
    items: [
      { id: "kyc", labelKey: "kyc", icon: Shield },
      { id: "kyb", labelKey: "kyb", icon: CheckCircle2 },
      { id: "ubo", labelKey: "ubo", icon: Link2 },
    ],
  },
  {
    id: "assets",
    labelKey: "assets",
    items: [
      { id: "assets", labelKey: "assets", icon: Box },
      { id: "johar-id", labelKey: "johar_id", icon: Fingerprint },
      { id: "passports", labelKey: "passports", icon: BookOpen },
      { id: "inventory", labelKey: "inventory", icon: Search },
    ],
  },
  {
    id: "lab",
    labelKey: "lab",
    items: [
      { id: "lab", labelKey: "lab", icon: FlaskConical },
      { id: "assay", labelKey: "assay", icon: Activity },
      { id: "equipment", labelKey: "equipment", icon: Cpu },
    ],
  },
  {
    id: "logistics",
    labelKey: "logistics",
    items: [
      { id: "logistics", labelKey: "logistics", icon: Globe },
      { id: "custody", labelKey: "custody", icon: Archive },
      { id: "warehouses", labelKey: "warehouses", icon: Warehouse },
    ],
  },
  {
    id: "finance",
    labelKey: "finance",
    items: [
      { id: "finance", labelKey: "finance", icon: DollarSign },
      { id: "invoices", labelKey: "invoices", icon: FileText },
      { id: "payments", labelKey: "payments", icon: CreditCard },
    ],
  },
  {
    id: "marketplace",
    labelKey: "marketplace",
    items: [
      { id: "marketplace", labelKey: "marketplace", icon: ShoppingCart },
      { id: "offers", labelKey: "offers", icon: Tag },
      { id: "negotiations", labelKey: "negotiations", icon: RefreshCw },
      { id: "auctions", labelKey: "auctions", icon: Gavel },
    ],
  },
  {
    id: "compliance",
    labelKey: "compliance",
    items: [
      { id: "compliance", labelKey: "compliance", icon: Eye },
      { id: "aml", labelKey: "aml", icon: Crosshair },
      { id: "sanctions", labelKey: "sanctions", icon: ShieldCheck },
      { id: "security", labelKey: "security", icon: Lock },
    ],
  },
  {
    id: "legal",
    labelKey: "legal",
    items: [
      { id: "contracts", labelKey: "contracts", icon: Briefcase },
      { id: "notary", labelKey: "notary", icon: PenTool },
      { id: "legal", labelKey: "legal", icon: Scale },
    ],
  },
  {
    id: "ai",
    labelKey: "ai_pricing",
    items: [
      { id: "ai-pricing", labelKey: "ai_pricing", icon: Bot },
      { id: "ai-fraud", labelKey: "ai_fraud", icon: AlertTriangle },
      { id: "ai-risk", labelKey: "ai_risk", icon: TrendingUp },
    ],
  },
  {
    id: "settings",
    labelKey: "settings",
    items: [
      { id: "settings", labelKey: "settings", icon: Settings },
      { id: "users", labelKey: "users", icon: User },
      { id: "roles", labelKey: "roles", icon: Key },
      { id: "audit", labelKey: "audit", icon: ClipboardList },
      { id: "support", labelKey: "support", icon: Headphones },
      { id: "hr", labelKey: "hr", icon: Users },
    ],
  },
];

export interface PlatformNavEntry extends PlatformNavItem {
  sectionId: string;
  sectionLabelKey: string;
  sectionIndex: number;
}

export const PLATFORM_NAV_ENTRIES: PlatformNavEntry[] = PLATFORM_NAV.flatMap(
  (section, sectionIndex) =>
    section.items.map((item) => ({
      ...item,
      sectionId: section.id,
      sectionLabelKey: section.labelKey,
      sectionIndex,
    }))
);

export function findPlatformNavEntry(
  pageId: string
): PlatformNavEntry | undefined {
  return PLATFORM_NAV_ENTRIES.find((entry) => entry.id === pageId);
}
