import { redirect } from "next/navigation";

export default function LegacyMockTestPage() {
  redirect("/review");
}
