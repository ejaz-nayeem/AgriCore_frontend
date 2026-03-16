"use client";
import { useEffect, useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import api from '../../../lib/axios';
import { useRouter } from 'next/navigation';

export default function CustomerDashboard() {
    const { user, logout, loading } = useAuth();
    const [customerData, setCustomerData] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();

    useEffect(() => {
        if (!loading) {
            if (!user) router.push('/login');
            else if (user.role !== 'CUSTOMER') {
                alert("Restricted: Redirecting to Admin area.");
                router.push('/admin/dashboard');
            } else { fetchCustomerData(); }
        }
    }, [user, loading, router]);

    const fetchCustomerData = async () => {
        try {
            const res = await api.get('/api/customer-data/');
            setCustomerData(res.data.customer_data);
        } catch (err) { setError("Failed to load field data."); }
    };

    if (loading) return <div className="flex h-screen items-center justify-center text-green-600 font-bold">🌱 Growing your session...</div>;

    return (
        <div className="min-h-screen bg-[#f7fdf9]">
            {/* Header */}
            <nav className="bg-emerald-800 text-white p-5 shadow-xl flex justify-between items-center px-10">
                <div className="flex items-center gap-2">
                    <span className="text-2xl">🚜</span>
                    <h1 className="text-xl font-bold tracking-tight">AgriCore <span className="font-light">Customer</span></h1>
                </div>
                <div className="flex items-center gap-6">
                    <span className="hidden md:inline italic text-emerald-200">Welcome, {user?.username}</span>
                    <button onClick={logout} className="bg-emerald-600 hover:bg-emerald-500 px-5 py-2 rounded-lg font-bold transition-all shadow-md">
                        Logout
                    </button>
                </div>
            </nav>

            <main className="max-w-6xl mx-auto p-10">
                <div className="flex flex-col md:flex-row gap-10">
                    
                    {/* Profile Card */}
                    <div className="w-full md:w-1/3 space-y-6">
                        <div className="bg-white rounded-3xl p-8 shadow-sm border border-emerald-100 text-center">
                            <div className="w-24 h-24 bg-emerald-100 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl">👤</div>
                            <h3 className="text-2xl font-bold text-gray-800 capitalize">{user?.username}</h3>
                            <p className="text-emerald-600 font-medium">Verified {user?.role}</p>
                        </div>
                    </div>

                    {/* Data Card */}
                    <div className="w-full md:w-2/3">
                        <div className="bg-white rounded-3xl p-10 shadow-lg border border-emerald-50 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-2 h-full bg-emerald-500"></div>
                            <h2 className="text-3xl font-black text-gray-800 mb-6">Your Agricultural Profile</h2>
                            
                            {error ? (
                                <div className="p-4 bg-red-50 text-red-600 rounded-xl">{error}</div>
                            ) : (
                                <div className="space-y-6">
                                    <p className="text-gray-500 leading-relaxed text-lg">
                                        Hello, {user?.username}! Based on your subscription, your agricultural data is processed and secured below:
                                    </p>
                                    <div className="bg-emerald-50 border-2 border-emerald-200 p-8 rounded-2xl">
                                        <p className="text-2xl text-emerald-900 font-serif italic text-center">
                                            "{customerData || "Gathering crop reports..."}"
                                        </p>
                                    </div>
                                    <div className="flex gap-4">
                                        <button className="flex-1 bg-white border-2 border-emerald-700 text-emerald-700 font-bold py-3 rounded-xl hover:bg-emerald-50">Download Report</button>
                                        <button className="flex-1 bg-emerald-700 text-white font-bold py-3 rounded-xl hover:bg-emerald-800 shadow-lg">New Order</button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
}