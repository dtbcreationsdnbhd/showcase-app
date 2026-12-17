import { verifyRecaptcha } from "@/lib/recaptcha";

export async function POST(request: Request) {
  let token = "";
  try {
    const body = (await request.json()) as { token?: unknown };
    if (typeof body.token === "string") token = body.token;
  } catch {
    return Response.json({ success: false }, { status: 400 });
  }

  const success = await verifyRecaptcha(token);
  return Response.json({ success }, { status: success ? 200 : 400 });
}
