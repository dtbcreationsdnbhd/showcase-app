import type { Metadata } from "next";
import { Geist } from "next/font/google";

import ThemeRegistry from "@/components/ThemeRegistry";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

export const metadata: Metadata = {
  title: "Back Office",
  description: "Back office sign in",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={geist.variable}>
      <body>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
