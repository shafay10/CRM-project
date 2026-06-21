import React, { useState, useContext, useEffect, useRef } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import { User, Mail, Shield, Camera, Save, Key, UserCircle, Globe, Image as ImageIcon, Link as LinkIcon } from 'lucide-react';
import { toast } from 'react-toastify';
import './Dashboard.css';

const Profile = () => {
    const { user, updateUser } = useContext(AuthContext);
    const [loading, setLoading] = useState(false);
    const fileInputRef = useRef(null);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        profile_image: user?.profile_image || '',
        linkedin_url: user?.linkedin_url || '',
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    useEffect(() => {
        if (user) {
            setFormData(prev => ({
                ...prev,
                name: user.name,
                email: user.email,
                profile_image: user.profile_image || '',
                linkedin_url: user.linkedin_url || ''
            }));
        }
    }, [user]);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 2 * 1024 * 1024) {
                return toast.error("File is too large (max 2MB)");
            }
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData(prev => ({ ...prev, profile_image: reader.result }));
                toast.info("Image selected. Click 'Sync Changes' to save.");
            };
            reader.readAsDataURL(file);
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        
        if (formData.newPassword && formData.newPassword !== formData.confirmPassword) {
            return toast.error('New passwords do not match');
        }

        setLoading(true);
        try {
            const res = await api.put('/auth/profile', {
                name: formData.name,
                email: formData.email,
                profile_image: formData.profile_image,
                linkedin_url: formData.linkedin_url,
                currentPassword: formData.currentPassword,
                newPassword: formData.newPassword
            });
            
            updateUser(res.data);
            toast.success('Profile intelligence synchronized!');
            setFormData(prev => ({ ...prev, currentPassword: '', newPassword: '', confirmPassword: '' }));
        } catch (error) {
            toast.error(error.response?.data?.message || 'Update failed');
        } finally {
            setLoading(false);
        }
    };

    if (!user) return <div className="flex items-center justify-center h-full text-slate-500 font-bold">Initializing session...</div>;

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Security & Identity</h1>
                    <p className="text-slate-500 font-medium mt-1">Manage your digital presence and access credentials.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Side: Avatar & Basic Info */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="stat-card-premium text-center">
                        <div className="relative w-32 h-32 mx-auto mb-6">
                            {formData.profile_image ? (
                                <img src={formData.profile_image} alt="Profile" className="w-full h-full rounded-3xl object-cover shadow-2xl" />
                            ) : (
                                <div className="w-full h-full rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-4xl font-black text-white shadow-2xl shadow-blue-500/20">
                                    {user.name.charAt(0)}
                                </div>
                            )}
                            <button 
                                onClick={() => fileInputRef.current?.click()}
                                className="absolute -bottom-2 -right-2 p-2.5 bg-blue-600 rounded-xl shadow-xl border border-white dark:border-slate-700 text-white hover:scale-110 transition-transform"
                            >
                                <Camera size={18} />
                            </button>
                            <input 
                                type="file" 
                                ref={fileInputRef} 
                                onChange={handleFileChange} 
                                className="hidden" 
                                accept="image/*"
                            />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">{user.name}</h3>
                        <p className="text-sm font-semibold text-blue-600 uppercase tracking-wider mt-1">{user.role}</p>
                        
                        <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 space-y-4 text-left">
                            <div className="flex items-center justify-between text-xs">
                                <span className="text-slate-500 font-bold uppercase tracking-widest">Status</span>
                                <span className="px-2 py-1 bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400 rounded-lg font-black uppercase">Active</span>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                                <span className="text-slate-500 font-bold uppercase tracking-widest">Level</span>
                                <span className="text-slate-900 dark:text-slate-300 font-black">{user.role === 'Admin' ? 'Level 5 Access' : 'Standard Access'}</span>
                            </div>
                        </div>
                    </div>

                    <div className="stat-card-premium p-6">
                        <h4 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center">
                            <Shield size={18} className="mr-2 text-blue-600" />
                            Active Rights
                        </h4>
                        <ul className="space-y-3">
                            <li className="flex items-center text-xs font-bold text-slate-600 dark:text-slate-400">
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2"></div>
                                Lead Pipeline Operations
                            </li>
                            {['Admin', 'Manager'].includes(user.role) && (
                                <li className="flex items-center text-xs font-bold text-slate-600 dark:text-slate-400">
                                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2"></div>
                                    Personnel Management
                                </li>
                            )}
                        </ul>
                    </div>
                </div>

                {/* Right Side: Forms */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="table-container-premium p-8">
                        <div className="flex items-center space-x-3 mb-8">
                            <div className="p-2.5 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600">
                                <UserCircle size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">Identity Intelligence</h3>
                                <p className="text-xs text-slate-500 font-medium">Synchronize your professional details.</p>
                            </div>
                        </div>

                        <form onSubmit={handleUpdate} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Agent Name</label>
                                    <div className="relative">
                                        <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-blue-500/20 text-slate-900 dark:text-white" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Secure Email</label>
                                    <div className="relative">
                                        <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-blue-500/20 text-slate-900 dark:text-white" />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">LinkedIn Profile URL</label>
                                <div className="relative">
                                    <LinkIcon size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#0077b5]" />
                                    <input 
                                        type="text" 
                                        placeholder="https://linkedin.com/in/username"
                                        value={formData.linkedin_url}
                                        onChange={e => setFormData({...formData, linkedin_url: e.target.value})}
                                        className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-blue-500/20 text-slate-900 dark:text-white"
                                    />
                                </div>
                            </div>

                            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                                <button type="submit" disabled={loading} className="btn-primary-premium flex items-center space-x-2">
                                    {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <Save size={18} />}
                                    <span>Sync Identity</span>
                                </button>
                            </div>
                        </form>
                    </div>

                    <div className="table-container-premium p-8">
                        <div className="flex items-center space-x-3 mb-8">
                            <div className="p-2.5 bg-rose-50 dark:bg-rose-900/20 rounded-xl text-rose-600">
                                <Key size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">Access Key Management</h3>
                                <p className="text-xs text-slate-500 font-medium">Rotate your secure access credentials.</p>
                            </div>
                        </div>

                        <form onSubmit={handleUpdate} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Current Access Key</label>
                                <input type="password" value={formData.currentPassword} onChange={e => setFormData({...formData, currentPassword: e.target.value})} placeholder="••••••••" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-blue-500/20 text-slate-900 dark:text-white" />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">New Access Key</label>
                                    <input type="password" value={formData.newPassword} onChange={e => setFormData({...formData, newPassword: e.target.value})} placeholder="••••••••" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-blue-500/20 text-slate-900 dark:text-white" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Verify Key</label>
                                    <input type="password" value={formData.confirmPassword} onChange={e => setFormData({...formData, confirmPassword: e.target.value})} placeholder="••••••••" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-blue-500/20 text-slate-900 dark:text-white" />
                                </div>
                            </div>
                            <div className="pt-4 flex justify-end">
                                <button type="submit" disabled={loading} className="px-6 py-3 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl font-bold hover:bg-slate-200 transition-all">Rotate Access Keys</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
