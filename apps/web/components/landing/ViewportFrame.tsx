"use client";

import { useEffect, useState, type ReactNode } from "react";
import { FORCE_DESKTOP_STAGE } from "@/lib/landing-layout-mobile";

/** Desktop HTML first, so a wide window never mounts the mobile tree. */
export default function ViewportFrame({
  desktop,
  mobile,
  waitForViewport = false,
}: {
  desktop: ReactNode;
  mobile: ReactNode;
  /** Skip the first paint until the phone/desktop choice is known. */
  waitForViewport?: boolean;
}) {
  const [isMobile, setIsMobile] = useState<boolean | null>(waitForViewport ? null : false);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const apply = () => setIsMobile(query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  if (isMobile === null) return null;
  if (FORCE_DESKTOP_STAGE) return desktop;
  return isMobile ? mobile : desktop;
}
