import { redirect } from "next/navigation";

import OfficeShell from "@/components/office/OfficeShell";
import { roleOf } from "@/lib/roles";
import { createClient } from "@/lib/supabase/server";

export default async function OfficeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (roleOf(user) !== "admin") {
    redirect(user ? "/login?notice=forbidden" : "/login");
  }

  return <OfficeShell>{children}</OfficeShell>;
}
