import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

// routes that need the user to be logged in
const protectedRoutes = ["/dashboard"];

export async function middleware(req: NextRequest) {
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
    const { pathname } = req.nextUrl;

    const isProtected = protectedRoutes.some((route) => pathname.startsWith(route));

    if (isProtected && !token) {
        console.log("No token found, redirecting to signin");
        const signinUrl = new URL("/auth/signin", req.url);
        // so after login we can send them back to where they were trying to go
        signinUrl.searchParams.set("callbackUrl", pathname);
        return NextResponse.redirect(signinUrl);
    }

    return NextResponse.next();
}

// tell next.js which routes this middleware should run on
// skipping static files, images, and api routes since we dont need to check those
export const config = {
    matcher: [
        "/((?!_next/static|_next/image|favicon.ico|api).*)",
    ],
};