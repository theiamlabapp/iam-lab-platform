import { createElement } from "react";
import { ICON_OPTIONS, resolveIcon } from "@/lib/iconMap";
import type { LucideIcon } from "lucide-react";

const DEFAULT_FALLBACK = ICON_OPTIONS[2].Icon; // shield-check

export function CmsIcon({
  name,
  fallback,
  className,
}: {
  name?: unknown;
  fallback?: LucideIcon;
  className?: string;
}) {
  const IconComp = resolveIcon(name, fallback || DEFAULT_FALLBACK);
  return createElement(IconComp, { className, "aria-hidden": true });
}
