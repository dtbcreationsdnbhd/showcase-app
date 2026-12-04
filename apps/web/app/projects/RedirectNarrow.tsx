"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { MOBILE_BREAKPOINT } from "@/lib/landing-layout-mobile";

/** Phones have no projects page. Send them home; the desktop gallery stays. */
export default function RedirectNarrow({ href }: { href: string }) {
  const router = useRouter();

  useEffect(() => {
    const media = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    const go = () => {
      if (media.matches) router.replace(href);
    };
    go();
    media.addEventListener("change", go);
    return () => media.removeEventListener("change", go);
  }, [href, router]);

  return null;
}
