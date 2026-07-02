import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { getSupabasePublicKey, getSupabaseUrl, isSupabaseConfigured } from "./lib/supabase/config";

export async function proxy(request) {
  const host = request.headers.get("host") || "";
  const proto = request.headers.get("x-forwarded-proto") || request.nextUrl.protocol.replace(":", "");

  if ((host === "primedesignindia.com" || host === "www.primedesignindia.com") && proto === "http") {
    const url = request.nextUrl.clone();
    url.protocol = "https:";
    url.host = "www.primedesignindia.com";
    return NextResponse.redirect(url);
  }

  if (host === "primedesignindia.com") {
    const url = request.nextUrl.clone();
    url.protocol = "https:";
    url.host = "www.primedesignindia.com";
    return NextResponse.redirect(url);
  }

  let response = NextResponse.next({ request });

  if (!isSupabaseConfigured()) {
    return response;
  }

  const supabase = createServerClient(getSupabaseUrl(), getSupabasePublicKey(), {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      }
    }
  });

  await supabase.auth.getUser();
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|assets/|style.css).*)"]
};
