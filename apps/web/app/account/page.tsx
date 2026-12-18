import { redirect } from "next/navigation";
import { getLocale } from "@/lib/get-locale";
import { withLocale } from "@/lib/locale";

export default async function AccountRedirect() {
  const locale = await getLocale();
  redirect(withLocale("/review", locale));
}
