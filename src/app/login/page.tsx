"use client";
import { useState } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import api from '../../lib/axios';
import { useAuth } from '../../context/AuthContext';
import Link from 'next/link';

export default function LoginPage() {
    const [formData, setFormData] = useState({ username: '', password: '' });
    const { login } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await api.post('/api/login/', formData);
            login(res.data.access, res.data.refresh);
        } catch (err) {
            alert("Login failed. Check credentials.");
        }
    };

    const handleGoogleSuccess = async (response: any) => {
        try {
            const res = await api.post('/api/google-login/', { token: response.credential });
            login(res.data.access, res.data.refresh);
        } catch (err) {
            alert("Google login failed.");
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <div className="p-8 bg-white shadow-md rounded-lg w-96">
                <h1 className="text-2xl font-bold mb-6 text-center">AgriCore Login</h1>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input 
                        className="w-full p-2 border rounded" 
                        placeholder="Username" 
                        onChange={e => setFormData({...formData, username: e.target.value})}
                    />
                    <input 
                        className="w-full p-2 border rounded" 
                        type="password" 
                        placeholder="Password" 
                        onChange={e => setFormData({...formData, password: e.target.value})}
                    />
                    <button className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700">Login</button>
                </form>

                <div className="my-4 flex items-center justify-between">
                    <hr className="w-full"/> <span className="px-2 text-gray-400">OR</span> <hr className="w-full"/>
                </div>

                <div className="flex justify-center">
                    <GoogleLogin onSuccess={handleGoogleSuccess} />
                </div>

                <p className="mt-4 text-center text-sm">
                    New user? <Link href="/register" className="text-blue-600">Register here</Link>
                </p>
            </div>
        </div>
    );
}