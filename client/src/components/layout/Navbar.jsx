import React, { useContext, useState } from 'react';
import { LogOut, Bell, User, Settings, ChevronDown, Search, CheckCircle, Clock, Info } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [showProfile, setShowProfile] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const notifications = [
        { id: 1, title: 'New Lead Assigned', desc: 'Enterprise Cloud project assigned to you.', type: 'success', icon: CheckCircle, time: '2m ago' },
        { id: 2, title: 'Follow-up Due', desc: 'Meeting with Sarah Ahmed in 30 mins.', type: 'warning', icon: Clock, time: '15m ago' },
        { id: 3, title: 'System Update', desc: 'New CRM features have been deployed.', type: 'info', icon: Info, time: '1h ago' },
    ];

    return (
        <header className="navbar-premium h-20 flex items-center justify-between px-8 z-30 sticky top-0 shadow-sm">
            <div className="flex items-center flex-1">
                <div className="relative max-w-md w-full hidden md:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input 
                        type="text" 
                        placeholder="Search intelligence, leads, or members..." 
                        className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-xl py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500/20 transition-all"
                    />
                </div>
            </div>

            <div className="flex items-center space-x-6">
                {/* Notification Bell */}
                <div className="relative">
                    <button 
                        onClick={() => { setShowNotifications(!showNotifications); setShowProfile(false); }}
                        className={`relative p-2.5 rounded-xl transition-all ${showNotifications ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/30' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                    >
                        <Bell className="h-5 w-5" />
                        <span className="absolute top-2 right-2.5 w-2 h-2 bg-rose-500 border-2 border-white dark:border-slate-800 rounded-full animate-pulse"></span>
                    </button>

                    {showNotifications && (
                        <>
                            <div className="fixed inset-0 z-10" onClick={() => setShowNotifications(false)}></div>
                            <div className="absolute right-0 mt-3 w-80 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 py-2 z-20 profile-dropdown-premium">
                                <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                                    <h3 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-wider">Notifications</h3>
                                    <span className="text-[10px] font-bold text-blue-600 bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded-lg">3 New</span>
                                </div>
                                <div className="max-h-[350px] overflow-y-auto">
                                    {notifications.map((n) => (
                                        <div key={n.id} className="p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors border-b border-slate-50 dark:border-slate-800 cursor-pointer group">
                                            <div className="flex items-start space-x-3">
                                                <div className={`p-2 rounded-lg ${n.type === 'success' ? 'bg-emerald-50 text-emerald-600' : n.type === 'warning' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'}`}>
                                                    <n.icon size={16} />
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex items-center justify-between">
                                                        <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight">{n.title}</p>
                                                        <span className="text-[10px] text-slate-400 font-medium">{n.time}</span>
                                                    </div>
                                                    <p className="text-xs text-slate-500 font-medium mt-1 leading-relaxed">{n.desc}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="p-3 text-center">
                                    <button className="text-xs font-bold text-slate-500 hover:text-blue-600 transition-colors">Mark all as read</button>
                                </div>
                            </div>
                        </>
                    )}
                </div>

                {/* Profile Dropdown */}
                <div className="relative">
                    <button 
                        onClick={() => { setShowProfile(!showProfile); setShowNotifications(false); }}
                        className="flex items-center space-x-3 p-1.5 pl-3 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl transition-all avatar-pulse"
                    >
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-bold text-slate-800 dark:text-white leading-tight">{user.name}</p>
                            <p className="text-xs font-medium text-slate-500 leading-tight uppercase tracking-wide">{user.role}</p>
                        </div>
                        <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/20 border-2 border-white/10 overflow-hidden">
                            {user.profile_image ? (
                                <img src={user.profile_image} alt="Profile" className="w-full h-full object-cover" />
                            ) : (
                                user.name.charAt(0)
                            )}
                        </div>
                        <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform duration-300 ${showProfile ? 'rotate-180' : ''}`} />
                    </button>

                    {showProfile && (
                        <>
                            <div className="fixed inset-0 z-10" onClick={() => setShowProfile(false)}></div>
                            <div className="absolute right-0 mt-3 w-64 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 py-2 z-20 profile-dropdown-premium">
                                <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800">
                                    <p className="text-sm font-black text-slate-800 dark:text-white leading-tight">{user.name}</p>
                                    <p className="text-[11px] text-slate-500 font-semibold truncate mt-1">{user.email}</p>
                                </div>
                                <div className="p-2">
                                    <Link to="/profile" onClick={() => setShowProfile(false)} className="flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm text-slate-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 transition-all font-semibold">
                                        <User className="h-4 w-4" />
                                        <span>My Profile</span>
                                    </Link>
                                    <Link to="/settings" onClick={() => setShowProfile(false)} className="flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm text-slate-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 transition-all font-semibold">
                                        <Settings className="h-4 w-4" />
                                        <span>System Settings</span>
                                    </Link>
                                </div>
                                <div className="mx-2 my-1 h-px bg-slate-100 dark:bg-slate-800"></div>
                                <div className="p-2">
                                    <button 
                                        onClick={handleLogout}
                                        className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-bold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-all"
                                    >
                                        <LogOut className="h-4 w-4" />
                                        <span>Secure Logout</span>
                                    </button>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Navbar;
