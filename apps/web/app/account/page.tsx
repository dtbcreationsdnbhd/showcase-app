import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { signOutAccount } from "@/app/account/actions";
import { getLocale } from "@/lib/get-locale";
import { withLocale } from "@/lib/locale";
import { roleOf } from "@/lib/roles";
import { createClient } from "@/lib/supabase/server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const title = locale === "zh" ? "账户" : "Account";
  return { title: `${title} · VISECONNECT` };
}

export default async function AccountPage() {
  const locale = await getLocale();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (roleOf(user) !== "user") redirect(withLocale("/login", locale));

  return (
    <main className="flex flex-1 items-center justify-center bg-white text-neutral-900">
      <form action={signOutAccount}>
        <button
          type="submit"
          className="cursor-pointer rounded-full border border-neutral-900 px-6 py-2 text-sm font-medium"
        >
          {locale === "zh" ? "退出" : "Logout"}
        </button>
      </form>
    </main>
  );
}
