import Link from 'next/link';

export default function Home() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-green-50">
            <h1 className="text-4xl font-bold text-green-800">AgriCore Platform</h1>
            <p className="mt-4 text-gray-600 font-medium">Secure Agricultural Management System</p>
            <Link href="/login" className="mt-8 bg-green-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-700 transition-all">
                Go to Login
            </Link>
        </div>
    );
}