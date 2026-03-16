"use client";
import { useEffect, useState } from 'react';
import { useAuth } from '../../../context/AuthContext'; 
import api from '../../../lib/axios';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
    const { user, logout, loading } = useAuth(); 
    const [adminContent, setAdminContent] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();

    useEffect(() => {
        if (!loading) {
            if (!user) router.push('/login');
            else if (user.role !== 'ADMIN') {
                alert("Unauthorized!");
                router.push('/customer/dashboard');
            } else {
                fetchAdminData();
            }
        }
    }, [user, loading, router]);

    const fetchAdminData = async () => {
        try {
            const res = await api.get('/api/admin-data/');
            setAdminContent(res.data.admin_data);
        } catch (err) {
            setError("Error loading data.");
        }
    };

    if (loading) return <div style={{padding: '20px'}}>Loading Dashboard...</div>;

    return (
        <div style={{ padding: '40px', fontFamily: 'sans-serif', backgroundColor: '#fff', color: '#000', minHeight: '100vh' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
                <h1 style={{color: 'black'}}>Admin Dashboard (AgriCore)</h1>
                <div>
                    <span style={{color: 'black'}}>User: <strong>{user?.username}</strong></span>
                    {' | '}
                    <button 
                        onClick={logout} 
                        style={{ cursor: 'pointer', color: 'red', fontWeight: 'bold', border: '1px solid red', padding: '5px 10px', borderRadius: '5px' }}
                    >
                        LOGOUT
                    </button>
                </div>
            </div>

            <div style={{ marginTop: '20px' }}>
                <h2 style={{color: 'black'}}>Secure Backend Data:</h2>
                {error ? (
                    <p style={{ color: 'red' }}>{error}</p>
                ) : (
                    <div style={{ background: '#f9f9f9', padding: '20px', border: '1px solid #333', color: 'green', fontWeight: 'bold' }}>
                        {adminContent || "Fetching data..."}
                    </div>
                )}
            </div>
        </div>
    );
}