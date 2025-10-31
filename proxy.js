// middleware.js
import { NextResponse } from 'next/server';
import { NextRequest } from 'next/server';

// Define the paths
const PUBLIC_PATHS = ['/login', '/signup']; // Pages accessible without login
const PROTECTED_PATHS = ['/dashboard']; // Pages that require login

export function proxy(request) {
    const { pathname } = request.nextUrl;

    // 1. Check for the user data cookie

    const userDataCookie = request.cookies.get('user_data'); // Use 'app_user_data' if prefixed
    const isAuthenticated = !!userDataCookie;

    // --- Logic for Protected Pages ---
    // If the user tries to access a protected page
    if (PROTECTED_PATHS.some(path => pathname.startsWith(path))) {
        // If NOT authenticated, redirect to the login page
        if (!isAuthenticated) {
            const url = request.nextUrl.clone();
            url.pathname = '/login';
            return NextResponse.redirect(url);
        }
    }

    // --- Logic for Public Pages (Preventing Logged-in users from seeing Login/Register) ---
    // If the user tries to access a public page (like /login or /register)
    if (PUBLIC_PATHS.includes(pathname)) {
        // If IS authenticated, redirect to the home/dashboard page
        if (isAuthenticated) {
            const url = request.nextUrl.clone();
            url.pathname = '/'; // Or '/dashboard'
            return NextResponse.redirect(url);
        }
    }

    if (PUBLIC_PATHS.includes(pathname)) {
        // If IS authenticated (they are logged in), redirect them away
        if (isAuthenticated) {
            const url = request.nextUrl.clone();
            url.pathname = '/'; // Redirect to the home page or /dashboard

            // 🚨 This line executes the redirection
            return NextResponse.redirect(url);
        }
    }

    // Allow the request to proceed if no redirection is needed
    return NextResponse.next();
}

