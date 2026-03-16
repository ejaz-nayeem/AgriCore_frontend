import { AuthProvider } from '../context/AuthContext';
import { GoogleOAuthProvider } from '@react-oauth/google';
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
    
    const googleId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "temp-id";

    return (
        <html lang="en">
            <body>
                <GoogleOAuthProvider clientId={googleId}>
                    <AuthProvider>
                        {children}
                    </AuthProvider>
                </GoogleOAuthProvider>
            </body>
        </html>
    );
}