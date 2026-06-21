import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Settings as SettingsIcon, Shield, Bell, Moon, Sun, Monitor, Database, Lock, UserPlus, FileText, CheckCircle } from 'lucide-react';
import { toast } from 'react-toastify';
import './Dashboard.css';

const Settings = () => {
    const { user } = useContext(AuthContext);
    const [activeTab, setActiveTab] = useState('general');
    const [darkMode, setDarkMode] = useState(false);

    const toggleTheme = () => {
        setDarkMode(!darkMode);
        document.documentElement.classList.toggle('dark');
        toast.info(`${!darkMode ? 'Dark' : 'Light'} mode enabled`);
    };

    const rolesInfo = {
        'Admin': {
            permissions: ['Full System Control', 'Manage All Users', 'Financial Reports', 'Database Backup', 'Lead Deletion'],
            access: 'Master Access'
        },
        'Manager': {
            permissions: ['Team Performance View', 'Assign Leads', 'Edit All Leads', 'Activity Logs', 'Approve Followups'],
            access: 'Strategic Access'
        },
        'Sales Agent': {
            permissions: ['Create Leads', 'Manage Assigned Leads', 'Track Own Followups', 'View Dashboard'],
            access: 'Operational Access'
        },
        'Sales Intern': {
            permissions: ['View Assigned Leads', 'Create Followups', 'Update Lead Status', 'Read Documentation'],
            access: 'Restricted Access'
        },
        'Clients': {
            permissions: ['View Own Project Lead', 'Message Assigned Agent', 'Check Followup History'],
            access: 'External Access'
        }
    };

    return (
        <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div>
                <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">System Configuration</h1>
                <p className="text-slate-500 font-medium mt-1">Configure global preferences, role permissions, and interface settings.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Sidebar Navigation */}
                <div className="lg:col-span-1 space-y-2">
                    <button 
                        onClick={() => setActiveTab('general')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'general' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                    >
                        <SettingsIcon size={18} />
                        <span>General Settings</span>
                    </button>
                    <button 
                        onClick={() => setActiveTab('roles')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'roles' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                    >
                        <Shield size={18} />
                        <span>Role Permissions</span>
                    </button>
                    <button 
                        onClick={() => setActiveTab('notifications')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'notifications' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                    >
                        <Bell size={18} />
                        <span>Notifications</span>
                    </button>
                    <button 
                        onClick={() => setActiveTab('appearance')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'appearance' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                    >
                        <Sun size={18} />
                        <span>Appearance</span>
                    </button>
                    <button 
                        onClick={() => setActiveTab('security')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'security' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                    >
                        <Lock size={18} />
                        <span>Security Audit</span>
                    </button>
                </div>

                {/* Main Content Area */}
                <div className="lg:col-span-3 space-y-6">
                    {activeTab === 'general' && (
                        <div className="table-container-premium p-8 space-y-8">
                            <div className="flex items-center space-x-4">
                                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-2xl text-blue-600">
                                    <Monitor size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">Global Preferences</h3>
                                    <p className="text-sm text-slate-500">Manage the core behavior of your CRM instance.</p>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                                    <div>
                                        <h4 className="font-bold text-slate-900 dark:text-white text-sm">Real-time Lead Sync</h4>
                                        <p className="text-xs text-slate-500 font-medium">Automatically refresh lead pipeline every 30 seconds.</p>
                                    </div>
                                    <div className="relative inline-block w-12 h-6 transition duration-200 ease-in-out rounded-full bg-slate-200 dark:bg-slate-700 cursor-pointer">
                                        <div className="absolute left-1 top-1 w-4 h-4 rounded-full bg-white transition-transform duration-200 ease-in-out translate-x-6 bg-blue-600"></div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                                    <div>
                                        <h4 className="font-bold text-slate-900 dark:text-white text-sm">Automatic Assignment</h4>
                                        <p className="text-xs text-slate-500 font-medium">Assign new leads to agents based on workload (Round Robin).</p>
                                    </div>
                                    <div className="relative inline-block w-12 h-6 transition duration-200 ease-in-out rounded-full bg-slate-200 dark:bg-slate-700 cursor-pointer">
                                        <div className="absolute left-1 top-1 w-4 h-4 rounded-full bg-white transition-transform duration-200 ease-in-out"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'roles' && (
                        <div className="space-y-6">
                            <div className="table-container-premium p-8">
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Role-Based Intelligence</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {Object.entries(rolesInfo).map(([role, info], idx) => (
                                        <div key={idx} className={`p-6 rounded-3xl border ${user.role === role ? 'bg-blue-50/50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-800' : 'bg-slate-50 dark:bg-slate-800/30 border-slate-100 dark:border-slate-800'}`}>
                                            <div className="flex items-center justify-between mb-4">
                                                <h4 className="font-black text-slate-900 dark:text-white">{role}</h4>
                                                <span className={`px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${user.role === role ? 'bg-blue-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400'}`}>
                                                    {info.access}
                                                </span>
                                            </div>
                                            <ul className="space-y-2">
                                                {info.permissions.map((p, i) => (
                                                    <li key={i} className="flex items-center text-xs font-semibold text-slate-500 dark:text-slate-400">
                                                        <CheckCircle size={12} className="mr-2 text-emerald-500" />
                                                        {p}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'appearance' && (
                        <div className="table-container-premium p-8">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-8">Interface Appearance</h3>
                            <div className="grid grid-cols-3 gap-6">
                                <button onClick={() => {if(darkMode) toggleTheme()}} className={`p-6 rounded-3xl border-2 transition-all text-center ${!darkMode ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20' : 'border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50'}`}>
                                    <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-sm text-amber-500">
                                        <Sun size={24} />
                                    </div>
                                    <p className="text-sm font-bold text-slate-900 dark:text-white">Light Mode</p>
                                </button>
                                <button onClick={() => {if(!darkMode) toggleTheme()}} className={`p-6 rounded-3xl border-2 transition-all text-center ${darkMode ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20' : 'border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50'}`}>
                                    <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-sm text-blue-500">
                                        <Moon size={24} />
                                    </div>
                                    <p className="text-sm font-bold text-slate-900 dark:text-white">Dark Mode</p>
                                </button>
                                <div className="p-6 rounded-3xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 opacity-50 cursor-not-allowed text-center">
                                    <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-sm text-slate-400">
                                        <Monitor size={24} />
                                    </div>
                                    <p className="text-sm font-bold text-slate-900 dark:text-white">System Default</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'notifications' && (
                        <div className="table-container-premium p-8 space-y-6">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Notification Alerts</h3>
                            <div className="space-y-4">
                                {['Email Alerts', 'System Push Notifications', 'SMS Follow-up Reminders', 'In-app Popups'].map((item, idx) => (
                                    <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/30 rounded-2xl">
                                        <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{item}</span>
                                        <div className="relative inline-block w-12 h-6 rounded-full bg-blue-600">
                                            <div className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white"></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'security' && (
                        <div className="table-container-premium p-8 space-y-8">
                            <div className="flex items-center justify-between">
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">Security & Audit</h3>
                                <button className="text-xs font-black uppercase text-rose-600 bg-rose-50 px-3 py-1.5 rounded-lg hover:bg-rose-100 transition-all tracking-wider">Flush Sessions</button>
                            </div>
                            <div className="space-y-4">
                                <div className="p-4 bg-slate-50 dark:bg-slate-800/30 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center space-x-4">
                                    <Database size={20} className="text-slate-400" />
                                    <div>
                                        <p className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Last Database Backup</p>
                                        <p className="text-sm text-slate-500 font-medium">May 13, 2026 — 02:45 AM (UTC)</p>
                                    </div>
                                </div>
                                <div className="p-4 bg-slate-50 dark:bg-slate-800/30 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center space-x-4">
                                    <Shield size={20} className="text-emerald-500" />
                                    <div>
                                        <p className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Two-Factor Authentication</p>
                                        <p className="text-sm text-slate-500 font-medium">Mandatory for Admin/Manager roles.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Settings;
