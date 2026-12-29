import { NextResponse, type NextRequest } from "next/server";
/** Redirect bare "/" to the default locale. Add locales in lib/i18n.ts. */
export function middleware(req: NextRequest) {
  if (req.nextUrl.pathname === "/") {
    const url = req.nextUrl.clone();
    url.pathname = "/en";
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}
export const config = { matcher: ["/"] };
