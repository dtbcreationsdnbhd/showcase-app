"use client";

import { usePathname } from "next/navigation";
import SiteCursor from "@/components/landing/SiteCursor";
import { stripLocale } from "@/lib/locale";

export default function SiteCursorGate() {
  const pathname = usePathname();
  if (stripLocale(pathname) === "/account") return null;
  return <SiteCursor />;
}
