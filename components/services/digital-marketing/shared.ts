import { BarChart3, FileText, Mail, Megaphone, MonitorSmartphone, Search, Share2, Target, type LucideIcon } from "lucide-react";

/** Shared by the server sections and the interactive pieces of /services/digital-marketing. */
export const AUDIT_HREF = "/contact?service=digital-marketing";

export const CHANNEL_ICONS: Record<string, LucideIcon> = {
  google: Search,
  meta: Target,
  social: Share2,
  email: Mail,
  content: FileText,
  landing: MonitorSmartphone,
  tracking: BarChart3,
  brand: Megaphone,
};

/** Links elsewhere on the page (#dm-ch-<id>) open that service in the explorer. */
export const channelHash = (id: string) => `#dm-ch-${id}`;
