import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";

import { createServerClient } from "@supabase/ssr";
import { defaultLocale, locales } from "@/i18n/routing";

const intlMiddleware = createMiddleware({
  locales: [...locales],
  defaultLocale,
  localePrefix: "always"
});

function isProtectedDashboard(pathname: string) {
  const [, locale, section] = pathname.split("/");
  return locales.includes(locale as (typeof locales)[number]) && section === "dashboard";
}

export async function middleware(request: NextRequest) {
  const intlResponse = intlMiddleware(request);
  const pathname = request.nextUrl.pathname;

  if (!isProtectedDashboard(pathname)) {
    return intlResponse;
  }

  const response = NextResponse.next({
    request: {
      headers: request.headers
    }
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            request.cookies.set(name, value);
            response.cookies.set(name, value, options);
            intlResponse.cookies.set(name, value, options);
          });
        }
      }
    }
  );

  const { data } = await supabase.auth.getSession();
  if (!data.session) {
    const [, locale] = pathname.split("/");
    const redirectTo = new URL(`/${locale}/auth`, request.url);
    redirectTo.searchParams.set("next", pathname);
    return NextResponse.redirect(redirectTo);
  }

  return intlResponse;
}

export const config = {
  matcher: ["/", "/(en|ar)/:path*"]
};
