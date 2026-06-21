import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, UserPlus, FileText, Settings, Sparkles } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';

const Sidebar = () => {
    const { user } = useContext(AuthContext);

    const navItems = [
        { path: '/dashboard', icon: LayoutDashboard, label: 'Overview', roles: ['Admin', 'Manager', 'Sales Agent', 'Sales Intern', 'Clients'] },
        { path: '/leads', icon: FileText, label: 'Leads Pipeline', roles: ['Admin', 'Manager', 'Sales Agent', 'Sales Intern', 'Clients'] },
        { path: '/users', icon: Users, label: 'Team Members', roles: ['Admin', 'Manager'] },
    ];

    return (
        <aside className="w-64 sidebar-container text-white flex flex-col h-screen fixed z-20 hidden lg:flex">
            <div className="p-8">
                <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                        <Sparkles className="text-white h-6 w-6" />
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight">Lead<span className="text-blue-500">CRM</span></h1>
                </div>
            </div>
            
            <nav className="flex-1 mt-4">
                <div className="px-6 mb-4 text-[10px] font-bold text-slate-500 uppercase tracking-[2px]">Main Menu</div>
                <ul className="space-y-1">
                    {navItems.map((item) => {
                        if (item.roles.includes(user.role)) {
                            return (
                                <li key={item.path}>
                                    <NavLink
                                        to={item.path}
                                        className={({ isActive }) =>
                                            `nav-link-premium ${isActive ? 'active' : ''}`
                                        }
                                    >
                                        <item.icon className="h-5 w-5 mr-3 opacity-70" />
                                        {item.label}
                                    </NavLink>
                                </li>
                            );
                        }
                        return null;
                    })}
                </ul>
            </nav>

            <div className="p-6 m-4 bg-slate-800/50 rounded-2xl border border-white/5 backdrop-blur-sm">
                <div className="flex items-center space-x-3 mb-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">System Active</span>
                </div>
                <div className="text-[11px] text-slate-400">Access: <span className="font-bold text-slate-100">{user.role}</span></div>
            </div>
        </aside>
    );
};

export default Sidebar;
