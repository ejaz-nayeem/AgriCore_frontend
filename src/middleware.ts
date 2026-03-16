import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    
    const token = request.cookies.get('access_token')?.value;
    const role = request.cookies.get('user_role')?.value; 
    const { pathname } = request.nextUrl;

    
    if (!token && (pathname.startsWith('/admin') || pathname.startsWith('/customer'))) {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    
    if (token && (pathname === '/login' || pathname === '/register' || pathname === '/')) {
        if (role === 'ADMIN') {
            return NextResponse.redirect(new URL('/admin/dashboard', request.url));
        }
        return NextResponse.redirect(new URL('/customer/dashboard', request.url));
    }

    return NextResponse.next();
}

 

export const config = {
    matcher: [
        '/admin/:path*', 
        '/customer/:path*', 
        '/login', 
        '/register', 
        '/'
    ],
};