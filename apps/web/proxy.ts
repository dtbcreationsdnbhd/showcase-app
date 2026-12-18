import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE, LOCALE_HEADER, PATHNAME_HEADER } from "@/lib/locale";
import { roleOf } from "@/lib/roles";
import { authCookieOptions, getSupabaseEnv } from "@/lib/supabase/env";

function isChinesePath(pathname: string): boolean {
  return pathname === "/zh" || pathname.startsWith("/zh/");
}

function barePath(pathname: string): string {
  const next = pathname.replace(/^\/zh(?=\/|$)/, "");
  return next === "" ? "/" : next;
}

function strippedUrl(request: NextRequest): URL {
  const url = request.nextUrl.clone();
  url.pathname = barePath(url.pathname);
  return url;
}

function localeResponse(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const chinese = isChinesePath(pathname);
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(LOCALE_HEADER, chinese ? "zh" : "en");
  requestHeaders.set(PATHNAME_HEADER, pathname);

  const response = chinese
    ? NextResponse.rewrite(strippedUrl(request), { request: { headers: requestHeaders } })
    : NextResponse.next({ request: { headers: requestHeaders } });

  response.cookies.set(LOCALE_COOKIE, chinese ? "zh" : "en", {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });

  return response;
}

export async function proxy(request: NextRequest) {
  let response = localeResponse(request);
  let account: { email?: string | null; app_metadata?: unknown } | null = null;

  try {
    const { url, key } = getSupabaseEnv();
    const supabase = createServerClient(url, key, {
      cookieOptions: authCookieOptions,
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });
          response = localeResponse(request);
          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, options);
          });
        },
      },
    });

    const result = await supabase.auth.getUser();
    account = result.data.user;
  } catch {
    return response;
  }

  const { pathname } = request.nextUrl;
  if (barePath(pathname) === "/review" && roleOf(account) !== "user") {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = isChinesePath(pathname) ? "/zh/login" : "/login";
    redirectUrl.search = "";
    const redirect = NextResponse.redirect(redirectUrl);
    response.cookies.getAll().forEach((cookie) => {
      redirect.cookies.set(cookie);
    });
    return redirect;
  }

  return response;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|.*\\..*).*)"],
};
