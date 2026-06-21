import React, { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { toast } from 'react-toastify';
import { UserPlus, Search, Shield, Mail, Calendar, MoreVertical, Trash2, CheckCircle, UserCheck } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import './Dashboard.css';

const Users = () => {
    const { user: currentUser } = useContext(AuthContext);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'Sales Intern' });

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const res = await api.get('/users');
            setUsers(res.data);
        } catch (error) {
            toast.error("Failed to fetch intelligence team data");
        } finally {
            setLoading(false);
        }
    };

    const handleRoleChange = async (userId, newRole) => {
        try {
            await api.put(`/users/${userId}/role`, { role: newRole });
            toast.success(`Role updated to ${newRole}`);
            fetchUsers();
        } catch (error) {
            toast.error('Strategic realignment failed');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/users', formData);
            toast.success('Agent onboarded successfully');
            setIsModalOpen(false);
            setFormData({ name: '', email: '', password: '', role: 'Sales Intern' });
            fetchUsers();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Onboarding failed');
        }
    };

    if (loading) return (
        <div className="flex h-full items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
        </div>
    );

    return (
        <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Team Intelligence</h1>
                    <p className="text-slate-500 font-medium mt-1">Manage organizational roles and access controls.</p>
                </div>
                {currentUser.role === 'Admin' && (
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="btn-primary-premium flex items-center justify-center space-x-2"
                    >
                        <UserPlus size={18} />
                        <span>Onboard New Agent</span>
                    </button>
                )}
            </div>

            {/* Users Grid/Table */}
            <div className="table-container-premium">
                <div className="px-8 py-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-white dark:bg-slate-900">
                    <div className="relative max-w-xs w-full">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input type="text" placeholder="Search members..." className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl py-2 pl-10 pr-4 text-sm" />
                    </div>
                    <div className="flex items-center space-x-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                        <span>Total Active Members:</span>
                        <span className="text-slate-900 dark:text-white text-sm">{users.length}</span>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="table-header-premium">
                            <tr>
                                <th className="px-8 py-4">Professional Detail</th>
                                <th className="px-8 py-4">Security Role</th>
                                <th className="px-8 py-4">Onboarding Date</th>
                                <th className="px-8 py-4 text-right">Strategic Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {users.map((u) => (
                                <tr key={u.id} className="table-row-premium">
                                    <td className="px-8 py-5">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 font-bold border border-white/10">
                                                {u.name.charAt(0)}
                                            </div>
                                            <div>
                                                <div className="font-bold text-slate-900 dark:text-white flex items-center">
                                                    {u.name}
                                                    {u.id === currentUser.id && <span className="ml-2 px-1.5 py-0.5 bg-blue-50 text-blue-600 text-[10px] rounded">YOU</span>}
                                                </div>
                                                <div className="text-xs text-slate-500 flex items-center mt-0.5">
                                                    <Mail size={10} className="mr-1 text-slate-400" />
                                                    {u.email}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        {currentUser.role === 'Admin' && u.id !== currentUser.id ? (
                                            <select 
                                                value={u.role}
                                                onChange={(e) => handleRoleChange(u.id, e.target.value)}
                                                className={`rounded-lg px-3 py-1.5 text-xs font-bold border-none outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer appearance-none
                                                    ${u.role === 'Admin' ? 'bg-purple-50 text-purple-700 dark:bg-purple-900/30' : 
                                                      u.role === 'Manager' ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/30' : 
                                                      'bg-slate-50 text-slate-700 dark:bg-slate-800'}`}
                                            >
                                                <option value="Admin">Admin</option>
                                                <option value="Manager">Manager</option>
                                                <option value="Sales Agent">Sales Agent</option>
                                                <option value="Sales Intern">Sales Intern</option>
                                                <option value="Clients">Client</option>
                                            </select>
                                        ) : (
                                            <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold
                                                ${u.role === 'Admin' ? 'bg-purple-50 text-purple-700 dark:bg-purple-900/30' : 
                                                  u.role === 'Manager' ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/30' : 
                                                  'bg-slate-50 text-slate-700 dark:bg-slate-800'}`}>
                                                <Shield size={12} className="mr-1.5" />
                                                {u.role}
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="flex items-center text-xs font-medium text-slate-500">
                                            <Calendar size={14} className="mr-2 opacity-50" />
                                            {new Date(u.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                                        </div>
                                    </td>
                                    <td className="px-8 py-5 text-right">
                                        <button className="p-2 text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-all">
                                            <MoreVertical size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Onboard Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
                    <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden transform animate-in slide-in-from-bottom-8">
                        <div className="px-8 py-6 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                            <h2 className="text-xl font-black text-slate-900 dark:text-white leading-tight">Onboard New Agent</h2>
                            <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                                <Plus size={24} className="rotate-45" />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-8 space-y-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Full Name</label>
                                <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-blue-500/20 text-slate-900 dark:text-white" placeholder="John Doe" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Security Email</label>
                                <input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-blue-500/20 text-slate-900 dark:text-white" placeholder="agent@company.com" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Temporary Password</label>
                                <input type="password" required value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-blue-500/20 text-slate-900 dark:text-white" placeholder="••••••••" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Access Clearance</label>
                                <select value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-blue-500/20 text-slate-900 dark:text-white">
                                    <option value="Admin">Admin (Full Control)</option>
                                    <option value="Manager">Manager (Strategic View)</option>
                                    <option value="Sales Agent">Sales Agent (Field Operations)</option>
                                    <option value="Sales Intern">Sales Intern (Support)</option>
                                    <option value="Clients">Client (Limited View)</option>
                                </select>
                            </div>
                            <div className="pt-6 flex justify-end space-x-4 border-t border-slate-100 dark:border-slate-800">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-3 text-sm font-bold text-slate-500 hover:text-slate-700 transition-colors">Discard</button>
                                <button type="submit" className="btn-primary-premium shadow-xl">Complete Onboarding</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Users;
