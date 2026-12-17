type VerifyResponse = { success?: boolean };

export async function verifyRecaptcha(token: string): Promise<boolean> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  const response = token.trim();
  if (!secret || response.length < 20 || response.length > 4000) return false;

  const upstream = await fetch("https://www.google.com/recaptcha/api/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ secret, response }),
  });
  const data = (await upstream.json()) as VerifyResponse;
  return data.success === true;
}
