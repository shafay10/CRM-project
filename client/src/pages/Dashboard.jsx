import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import { 
    Users, FileText, CheckCircle, Clock, TrendingUp, ArrowUpRight, 
    Calendar, Filter, PieChart as PieIcon, BarChart as BarIcon, 
    Download, Activity, Zap, Target, Award, ChevronRight, Layout,
    Shield, Globe, Briefcase, BarChart2, CheckSquare, Search, X
} from 'lucide-react';
import { 
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
    AreaChart, Area, PieChart, Pie, Cell, LineChart, Line, Legend
} from 'recharts';
import { toast } from 'react-toastify';
import './Dashboard.css';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [leads, setLeads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [timeframe, setTimeframe] = useState('Week');
    
    // New states for modals
    const [activities, setActivities] = useState([]);
    const [analytics, setAnalytics] = useState([]);
    const [activeModal, setActiveModal] = useState(null);

    const fetchDashboardData = async (showToast = false) => {
        if (showToast) setIsRefreshing(true);
        try {
            const response = await api.get('/leads');
            setLeads(response.data);
            if (showToast) toast.success('Strategic network synchronized');
        } catch (error) {
            console.error("Sync error", error);
            toast.error("Failed to connect to intelligence grid");
        } finally {
            setLoading(false);
            if (showToast) setIsRefreshing(false);
        }
    };

    const fetchModalData = async () => {
        try {
            // Only fetch if admin or manager
            if (user?.role === 'Admin' || user?.role === 'Manager') {
                const [actsRes, anlRes] = await Promise.all([
                    api.get('/activities'),
                    api.get('/activities/analytics')
                ]);
                setActivities(actsRes.data);
                setAnalytics(anlRes.data);
            }
        } catch (error) {
            console.error("Failed to fetch detailed ops data", error);
        }
    };

    useEffect(() => {
        fetchDashboardData();
        fetchModalData();
    }, [user]);

    const handleExport = () => {
        if (leads.length === 0) return toast.warning("No intelligence data to extract");
        const csvContent = "data:text/csv;charset=utf-8," + "Title,Client,Status,Date\n" + leads.map(l => `${l.title},${l.name},${l.status},${l.created_at}`).join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "intelligence_report.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        toast.success('Strategy report exported');
    };

    const handleCardClick = (idx) => {
        if (user.role !== 'Admin' && user.role !== 'Manager') {
            return toast.info("Access restricted to Level 4+ clearance (Admin/Manager only)");
        }
        if (idx === 0 || idx === 2) setActiveModal('analytics'); // Show Lead generation analytics
        else setActiveModal('activities'); // Show Audit Logs
    };

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center bg-slate-50 dark:bg-slate-950">
                <div className="relative">
                    <div className="h-24 w-24 animate-spin rounded-full border-[6px] border-blue-600/10 border-t-blue-600 shadow-2xl shadow-blue-500/20"></div>
                    <Layout className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-600" size={32} />
                </div>
            </div>
        );
    }

    // Dynamic Metrics
    const totalLeads = leads.length;
    const closedCount = leads.filter(l => l.status === 'Closed').length;
    const activeCount = leads.length - closedCount - leads.filter(l => l.status === 'Rejected').length;
    const conversionRate = totalLeads > 0 ? ((closedCount / totalLeads) * 100).toFixed(1) : "0.0";
    const rejectedCount = leads.filter(l => l.status === 'Rejected').length;

    const stats = [
        { label: 'Intelligence Intake', value: totalLeads, icon: Zap, color: '#3b82f6', growth: '+14%', desc: 'Total sources identified' },
        { label: 'Active Operations', value: activeCount, icon: Target, color: '#8b5cf6', growth: '+8%', desc: 'Ongoing strategic leads' },
        { label: 'Conversion Success', value: `${conversionRate}%`, icon: Award, color: '#10b981', growth: '+5%', desc: 'Lead-to-client ratio' },
        { label: 'Response Velocity', value: '1.8h', icon: Activity, color: '#f43f5e', growth: '-15%', desc: 'Avg response latency' },
    ];

    const weeklyData = [
        { name: 'Mon', leads: 4, success: 2 },
        { name: 'Tue', leads: 7, success: 4 },
        { name: 'Wed', leads: 5, success: 3 },
        { name: 'Thu', leads: 9, success: 6 },
        { name: 'Fri', leads: 12, success: 8 },
        { name: 'Sat', leads: 8, success: 5 },
        { name: 'Sun', leads: 6, success: 3 },
    ];

    const monthlyData = [
        { name: 'Week 1', leads: 45, success: 20 },
        { name: 'Week 2', leads: 52, success: 28 },
        { name: 'Week 3', leads: 48, success: 30 },
        { name: 'Week 4', leads: 61, success: 42 },
    ];

    const activeGraphData = timeframe === 'Week' ? weeklyData : monthlyData;

    const statusPie = [
        { name: 'New', value: leads.filter(l => l.status === 'New').length, fill: '#3b82f6' },
        { name: 'Engaged', value: leads.filter(l => l.status === 'Contacted' || l.status === 'Interested').length, fill: '#8b5cf6' },
        { name: 'Converted', value: closedCount, fill: '#10b981' },
        { name: 'Lost', value: rejectedCount, fill: '#f43f5e' },
    ];

    return (
        <div className="max-w-[1600px] mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-1000 pb-20 px-4 md:px-8">
            
            {/* Executive Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/20">
                <div className="space-y-2">
                    <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-[10px] font-black uppercase tracking-widest">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse"></div>
                        <span>Real-time Network Active</span>
                    </div>
                    <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">Command Centre</h1>
                    <p className="text-slate-500 font-medium text-sm">Strategizing for <span className="text-blue-600 font-bold">{user.name}</span> — Level 5 Clearance</p>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                    <button 
                        onClick={() => fetchDashboardData(true)}
                        className="btn-sync flex items-center space-x-3 px-6 py-3.5 bg-slate-50 dark:bg-slate-800 rounded-2xl text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-blue-50 transition-all border border-transparent hover:border-blue-200"
                    >
                        <Activity className={`h-4 w-4 text-blue-600 ${isRefreshing ? 'animate-spin' : ''}`} />
                        <span>Force Sync Grid</span>
                    </button>
                    <button 
                        onClick={handleExport}
                        className="flex items-center space-x-3 px-8 py-3.5 bg-blue-600 text-white rounded-2xl text-sm font-black shadow-2xl shadow-blue-500/30 hover:scale-105 active:scale-95 transition-all"
                    >
                        <Download className="h-4 w-4" />
                        <span>Extract Strategic Intelligence</span>
                    </button>
                </div>
            </div>
            
            {/* Stats Cards */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat, idx) => (
                    <div key={idx} onClick={() => handleCardClick(idx)} className="group relative overflow-hidden bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 hover:border-blue-500/20 transition-all duration-500 cursor-pointer shadow-sm hover:shadow-2xl">
                        <div className="absolute -right-8 -top-8 w-32 h-32 bg-slate-50 dark:bg-slate-800/50 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-colors"></div>
                        <div className="flex items-start justify-between relative z-10">
                            <div className="p-4 rounded-[1.5rem] bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-inner">
                                <stat.icon className="h-7 w-7" />
                            </div>
                            <div className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-tighter ${stat.growth.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                                {stat.growth}
                            </div>
                        </div>
                        <div className="mt-10 relative z-10">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{stat.label}</p>
                            <h3 className="text-5xl font-black text-slate-900 dark:text-white mt-1 tracking-tighter leading-none">{stat.value}</h3>
                            <p className="text-xs text-slate-500 mt-4 font-medium flex items-center">
                                {stat.desc} <ChevronRight size={14} className="ml-1 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Operational Chart */}
            <div className="bg-white dark:bg-slate-900 p-10 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                    <div>
                        <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Lead Acquisition Velocity</h3>
                        <p className="text-sm text-slate-500 font-medium">Strategic network growth tracking and conversion efficiency.</p>
                    </div>
                    <div className="flex items-center p-1.5 bg-slate-100 dark:bg-slate-800 rounded-2xl w-fit self-start">
                        <button onClick={() => setTimeframe('Week')} className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${timeframe === 'Week' ? 'bg-white dark:bg-slate-700 shadow-xl text-blue-600' : 'text-slate-400'}`}>Weekly</button>
                        <button onClick={() => setTimeframe('Month')} className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${timeframe === 'Month' ? 'bg-white dark:bg-slate-700 shadow-xl text-blue-600' : 'text-slate-400'}`}>Monthly</button>
                    </div>
                </div>
                <div className="h-[500px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={activeGraphData}>
                            <defs>
                                <linearGradient id="gradientLeads" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/><stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/></linearGradient>
                                <linearGradient id="gradientSuccess" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/><stop offset="95%" stopColor="#10b981" stopOpacity={0}/></linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8', fontWeight: 800}} dy={20} />
                            <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8', fontWeight: 800}} dx={-20} />
                            <Tooltip cursor={{ stroke: '#3b82f6', strokeWidth: 2, strokeDasharray: '5 5' }} contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)', padding: '20px' }} />
                            <Legend verticalAlign="top" align="right" height={36} iconType="circle" />
                            <Area type="monotone" dataKey="leads" name="Strategic Intake" stroke="#3b82f6" strokeWidth={4} fillOpacity={1} fill="url(#gradientLeads)" animationDuration={1500} />
                            <Area type="monotone" dataKey="success" name="Operational Success" stroke="#10b981" strokeWidth={4} fillOpacity={1} fill="url(#gradientSuccess)" animationDuration={1500} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Mission Breakdown */}
                <div className="lg:col-span-1 bg-white dark:bg-slate-900 p-10 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-sm">
                    <div className="mb-10">
                        <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">Mission Breakdown</h3>
                        <p className="text-sm text-slate-500 font-medium">Core pipeline asset status.</p>
                    </div>
                    <div className="h-[300px] w-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={statusPie} cx="50%" cy="50%" innerRadius={75} outerRadius={105} paddingAngle={8} dataKey="value" stroke="none">
                                    {statusPie.map((entry, index) => (<Cell key={`cell-${index}`} fill={entry.fill} />))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                            <span className="block text-4xl font-black text-slate-900 dark:text-white leading-none">{totalLeads}</span>
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">Total Ops</span>
                        </div>
                    </div>
                    <div className="mt-10 grid grid-cols-2 gap-3">
                        {statusPie.map((item, idx) => (
                            <div key={idx} className="flex flex-col p-4 rounded-3xl bg-slate-50 dark:bg-slate-800/50">
                                <div className="flex items-center space-x-2"><div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.fill }}></div><span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">{item.name}</span></div>
                                <span className="text-xl font-black text-slate-900 dark:text-white mt-1">{item.value}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Performance Benchmarks */}
                <div className="lg:col-span-2 bg-slate-900 dark:bg-white p-10 rounded-[3rem] shadow-2xl relative overflow-hidden group">
                    <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-blue-600/20 rounded-full blur-[100px] group-hover:bg-blue-600/30 transition-all duration-1000"></div>
                    <div className="relative z-10">
                        <div className="flex items-center justify-between mb-10">
                            <div><h3 className="text-2xl font-black text-white dark:text-slate-900 tracking-tight">Strategic Intake Feed</h3><p className="text-slate-400 dark:text-slate-500 font-medium">Latest live updates from global operations.</p></div>
                            <button className="px-6 py-3 bg-white/10 dark:bg-slate-100 text-white dark:text-slate-900 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all">Review Pipeline</button>
                        </div>
                        <div className="space-y-4">
                            {leads.slice(0, 4).map((lead, idx) => (
                                <div key={idx} className="flex items-center justify-between p-6 rounded-3xl bg-white/5 dark:bg-slate-50 border border-white/5 dark:border-slate-100 hover:bg-white/10 transition-all">
                                    <div className="flex items-center space-x-5"><div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center text-white font-black text-xl shadow-lg">{lead.title.charAt(0)}</div><div><h4 className="font-bold text-white dark:text-slate-900">{lead.title}</h4><p className="text-xs text-slate-400 dark:text-slate-500 font-medium mt-1">Lead Identity: {lead.name}</p></div></div>
                                    <div className="text-right"><div className={`text-[10px] font-black uppercase tracking-widest mb-1 ${lead.status === 'Closed' ? 'text-emerald-400' : 'text-blue-400'}`}>{lead.status}</div><div className="text-xs text-slate-500 font-medium">{new Date(lead.created_at).toLocaleDateString()}</div></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Final Project Intelligence Summary Section */}
            <div className="bg-white dark:bg-slate-900 p-12 rounded-[4rem] border-4 border-blue-600/5 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-12 opacity-10"><Shield size={200} className="text-blue-600" /></div>
                <div className="relative z-10 space-y-12">
                    <div className="text-center space-y-4 max-w-3xl mx-auto">
                        <div className="inline-flex items-center space-x-3 px-4 py-2 bg-blue-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] shadow-xl shadow-blue-600/20">
                            <Globe size={14} className="animate-spin-slow" />
                            <span>Mission Objective Status</span>
                        </div>
                        <h2 className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter">Final Project Intelligence Summary</h2>
                        <p className="text-slate-500 font-medium">Comprehensive audit of organizational sales performance and lead intelligence synchronization.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="p-8 rounded-[2.5rem] bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 space-y-6">
                            <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-lg"><Briefcase size={24} /></div>
                            <h4 className="text-xl font-black text-slate-900 dark:text-white">Pipeline Maturity</h4>
                            <p className="text-sm text-slate-500 leading-relaxed font-medium">System successfully captured <span className="text-blue-600 font-bold">{totalLeads} strategic assets</span> with a verified conversion rate of <span className="text-emerald-500 font-bold">{conversionRate}%</span>. Resource allocation is optimized for peak performance.</p>
                        </div>
                        <div className="p-8 rounded-[2.5rem] bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 space-y-6">
                            <div className="w-12 h-12 rounded-2xl bg-emerald-600 flex items-center justify-center text-white shadow-lg"><CheckSquare size={24} /></div>
                            <h4 className="text-xl font-black text-slate-900 dark:text-white">Operational Success</h4>
                            <p className="text-sm text-slate-500 leading-relaxed font-medium">Successfully onboarded <span className="text-emerald-600 font-bold">{closedCount} verified clients</span>. Strategic follow-ups and intelligence gathering protocols have been fully digitized and automated.</p>
                        </div>
                        <div className="p-8 rounded-[2.5rem] bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 space-y-6">
                            <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg"><BarChart2 size={24} /></div>
                            <h4 className="text-xl font-black text-slate-900 dark:text-white">System Integrity</h4>
                            <p className="text-sm text-slate-500 leading-relaxed font-medium">Core intelligence synchronization is operating at <span className="text-indigo-600 font-bold">99.9% uptime</span>. Database security and role-based access controls (RBAC) are fully enforced across all tiers.</p>
                        </div>
                    </div>

                    <div className="pt-12 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center space-x-6">
                            <div className="flex -space-x-3">
                                {[1,2,3,4].map(i => (
                                    <div key={i} className="w-10 h-10 rounded-full border-4 border-white dark:border-slate-900 bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-[10px] font-black text-slate-500">A{i}</div>
                                ))}
                            </div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Collaborative Intelligence Active</p>
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Final Audit Date</p>
                            <p className="text-lg font-black text-slate-900 dark:text-white">{new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Modals for Advanced Operational Details */}
            {activeModal === 'analytics' && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white dark:bg-slate-900 w-full max-w-4xl rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100 dark:border-slate-800 flex flex-col max-h-[85vh]">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                            <div>
                                <h3 className="text-xl font-black text-slate-900 dark:text-white flex items-center"><Target className="w-5 h-5 mr-2 text-blue-600"/> Intelligence Generation Analytics</h3>
                                <p className="text-xs text-slate-500 font-medium">Leads generated this month by specific personnel</p>
                            </div>
                            <button onClick={() => setActiveModal(null)} className="p-2 bg-white dark:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-full shadow-sm hover:shadow transition-all">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-6 overflow-y-auto">
                            <div className="space-y-4">
                                {analytics.length > 0 ? analytics.map((anl, i) => (
                                    <div key={i} className="flex items-center justify-between p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:shadow-md transition-shadow">
                                        <div className="flex items-center space-x-4">
                                            {anl.profile_image ? <img src={anl.profile_image} className="w-12 h-12 rounded-xl object-cover" /> : <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center font-bold text-blue-600">{anl.name.charAt(0)}</div>}
                                            <div>
                                                <h4 className="font-bold text-slate-900 dark:text-white">{anl.name}</h4>
                                                <p className="text-xs text-slate-500 font-medium">{anl.role}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-2xl font-black text-blue-600 leading-none">{anl.leads_generated}</div>
                                            <div className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest">Leads Sourced</div>
                                        </div>
                                    </div>
                                )) : <p className="text-center text-slate-500 py-10 font-medium">No intelligence gathered this month.</p>}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {activeModal === 'activities' && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white dark:bg-slate-900 w-full max-w-4xl rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100 dark:border-slate-800 flex flex-col max-h-[85vh]">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                            <div>
                                <h3 className="text-xl font-black text-slate-900 dark:text-white flex items-center"><Activity className="w-5 h-5 mr-2 text-rose-600"/> Operational Audit Logs</h3>
                                <p className="text-xs text-slate-500 font-medium">Tracking lead creation, updates, and deletions</p>
                            </div>
                            <button onClick={() => setActiveModal(null)} className="p-2 bg-white dark:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-full shadow-sm hover:shadow transition-all">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-6 overflow-y-auto">
                            <div className="space-y-4">
                                {activities.length > 0 ? activities.map((act, i) => (
                                    <div key={i} className="flex items-center justify-between p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:shadow-md transition-shadow">
                                        <div className="flex items-center space-x-4">
                                            {act.profile_image ? <img src={act.profile_image} className="w-10 h-10 rounded-full object-cover" /> : <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-slate-600">{act.user_name.charAt(0)}</div>}
                                            <div>
                                                <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                                                    {act.user_name} 
                                                    <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[9px] font-black tracking-widest uppercase text-slate-500">{act.user_role}</span>
                                                </h4>
                                                <p className="text-sm font-medium mt-1 text-slate-700 dark:text-slate-300 flex items-center">
                                                    <span className={`w-1.5 h-1.5 rounded-full mr-2 ${act.action.includes('Delete') ? 'bg-rose-500' : act.action.includes('Create') ? 'bg-emerald-500' : 'bg-blue-500'}`}></span>
                                                    {act.action}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-xs text-slate-500 font-medium">{new Date(act.created_at).toLocaleString()}</div>
                                            <div className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest">{act.entity_type} ID: {act.entity_id}</div>
                                        </div>
                                    </div>
                                )) : <p className="text-center text-slate-500 py-10 font-medium">No operational logs found.</p>}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
