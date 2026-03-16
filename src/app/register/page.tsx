"use client";
import { useState } from 'react';
import api from '../../lib/axios';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
    const [formData, setFormData] = useState({ username: '', email: '', password: '', first_name: '', last_name: '' });
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/api/register/', formData);
            alert("Registration successful! Please login.");
            router.push('/login');
        } catch (err) {
            alert("Error registering user.");
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
            <form onSubmit={handleSubmit} className="p-8 bg-white shadow-lg rounded w-96 space-y-4">
                <h2 className="text-xl font-bold">Create Account</h2>
                <input className="w-full p-2 border" placeholder="Username" onChange={e => setFormData({...formData, username: e.target.value})}/>
                <input className="w-full p-2 border" placeholder="Email" type="email" onChange={e => setFormData({...formData, email: e.target.value})}/>
                <input className="w-full p-2 border" placeholder="Password" type="password" onChange={e => setFormData({...formData, password: e.target.value})}/>
                <button className="w-full bg-blue-600 text-white p-2 rounded">Sign Up</button>
            </form>
        </div>
    );
}