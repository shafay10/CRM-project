import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import { toast } from 'react-toastify';
import { Plus, Edit2, Phone, Mail, Filter, Search, Trash2, User, Tag, Calendar, Download, MoreHorizontal } from 'lucide-react';
import './Dashboard.css';

const Leads = () => {
    const { user } = useContext(AuthContext);
    const [leads, setLeads] = useState([]);
    const [users, setUsers] = useState([]); 
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({ title: '', name: '', email: '', phone: '', status: 'New', assigned_to: '' });
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        fetchLeads();
        if (['Admin', 'Manager', 'Sales Agent'].includes(user.role)) {
            fetchUsers();
        }
    }, [user.role]);

    const fetchLeads = async () => {
        try {
            const res = await api.get('/leads');
            setLeads(res.data);
        } catch (error) {
            toast.error("Failed to fetch intelligence sources");
        } finally {
            setLoading(false);
        }
    };

    const fetchUsers = async () => {
        try {
            const res = await api.get('/users');
            setUsers(res.data);
        } catch (error) {
            console.error("Strategic team retrieval failed", error);
        }
    };

    const handleOpenModal = (lead = null) => {
        if (lead) {
            setEditingId(lead.id);
            setFormData({
                title: lead.title,
                name: lead.name,
                email: lead.email || '',
                phone: lead.phone || '',
                status: lead.status,
                assigned_to: lead.assigned_to || ''
            });
        } else {
            setEditingId(null);
            setFormData({ title: '', name: '', email: '', phone: '', status: 'New', assigned_to: '' });
        }
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to terminate this intelligence source? This action is irreversible.')) {
            try {
                await api.delete(`/leads/${id}`);
                toast.success('Lead terminated successfully');
                fetchLeads();
            } catch (error) {
                toast.error('Termination failed');
            }
        }
    };

    const handleExport = () => {
        const csvContent = "data:text/csv;charset=utf-8," 
            + "Title,Name,Email,Phone,Status\n"
            + leads.map(l => `${l.title},${l.name},${l.email},${l.phone},${l.status}`).join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "intelligence_report.csv");
        document.body.appendChild(link);
        link.click();
        toast.success('Report exported successfully');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                await api.put(`/leads/${editingId}`, formData);
                toast.success('Intelligence update successful');
            } else {
                await api.post('/leads', formData);
                toast.success('New source onboarded');
            }
            setIsModalOpen(false);
            fetchLeads();
        } catch (error) {
            toast.error('Operation failed');
        }
    };

    if (loading) return (
        <div className="flex h-full items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
        </div>
    );

    return (
        <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Leads Pipeline</h1>
                    <p className="text-slate-500 font-medium mt-1">Strategic oversight of all current sales opportunities.</p>
                </div>
                <button
                    onClick={() => handleOpenModal()}
                    className="btn-primary-premium flex items-center justify-center space-x-2"
                >
                    <Plus size={18} />
                    <span>Create New Lead</span>
                </button>
            </div>

            {/* Filters Bar */}
            <div className="table-container-premium p-4 flex flex-col md:flex-row items-center justify-between gap-4 bg-white dark:bg-slate-900">
                <div className="relative flex-1 max-w-md w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input type="text" placeholder="Search pipeline..." className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500/20" />
                </div>
                <div className="flex items-center space-x-3">
                    <button onClick={handleExport} className="flex items-center space-x-2 px-3 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-800 transition-all text-xs font-bold uppercase tracking-wider">
                        <Download size={14} />
                        <span>Export CSV</span>
                    </button>
                    <button className="p-2.5 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-800 transition-all">
                        <Filter size={18} />
                    </button>
                    <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-800 mx-2 hidden md:block"></div>
                    <div className="flex items-center space-x-2">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Assets:</span>
                        <span className="text-sm font-bold text-slate-900 dark:text-white">{leads.length}</span>
                    </div>
                </div>
            </div>

            {/* Main Table */}
            <div className="table-container-premium">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="table-header-premium">
                            <tr>
                                <th className="px-8 py-4">Intelligence Detail</th>
                                <th className="px-8 py-4">Contact Gateway</th>
                                <th className="px-8 py-4">Mission Status</th>
                                <th className="px-8 py-4">Lead Professional</th>
                                <th className="px-8 py-4 text-right">Strategic Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {leads.map((lead) => (
                                <tr key={lead.id} className="table-row-premium">
                                    <td className="px-8 py-5">
                                        <div className="flex items-start space-x-3">
                                            <div className="mt-1 p-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-lg">
                                                <Tag size={14} />
                                            </div>
                                            <div>
                                                <div className="font-bold text-slate-900 dark:text-white leading-tight">{lead.title}</div>
                                                <div className="text-xs text-slate-500 font-medium mt-1 flex items-center">
                                                    <User size={10} className="mr-1" />
                                                    {lead.name}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="space-y-1">
                                            <div className="flex items-center text-xs font-medium text-slate-600 dark:text-slate-400">
                                                <Mail className="mr-2 h-3 w-3 text-blue-500" /> 
                                                {lead.email || '—'}
                                            </div>
                                            <div className="flex items-center text-xs font-medium text-slate-600 dark:text-slate-400">
                                                <Phone className="mr-2 h-3 w-3 text-emerald-500" /> 
                                                {lead.phone || '—'}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <select
                                            value={lead.status}
                                            onChange={(e) => {
                                                api.put(`/leads/${lead.id}`, { status: e.target.value }).then(() => fetchLeads());
                                            }}
                                            className={`rounded-lg px-3 py-1.5 text-xs font-bold border-none outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer appearance-none
                                                ${lead.status === 'New' ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/30' : 
                                                  lead.status === 'Closed' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30' : 
                                                  lead.status === 'Rejected' ? 'bg-rose-50 text-rose-700 dark:bg-rose-900/30' :
                                                  'bg-amber-50 text-amber-700 dark:bg-amber-900/30'}`}
                                        >
                                            <option value="New">New Source</option>
                                            <option value="Contacted">Engaged</option>
                                            <option value="Interested">High Potential</option>
                                            <option value="Follow-up">Nurturing</option>
                                            <option value="Closed">Converted</option>
                                            <option value="Rejected">Lost</option>
                                        </select>
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="flex items-center space-x-2">
                                            <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-400 border border-white/10">
                                                {(lead.assigned_to_name || 'U').charAt(0)}
                                            </div>
                                            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{lead.assigned_to_name || 'Unassigned'}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5 text-right">
                                        <div className="flex items-center justify-end space-x-2">
                                            <button onClick={() => handleOpenModal(lead)} title="Update" className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-all">
                                                <Edit2 size={16} />
                                            </button>
                                            {user.role === 'Admin' && (
                                                <button onClick={() => handleDelete(lead.id)} title="Remove" className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg transition-all">
                                                    <Trash2 size={16} />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
                    <div className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden transform animate-in slide-in-from-bottom-8">
                        <div className="px-8 py-6 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                            <h2 className="text-xl font-black text-slate-900 dark:text-white leading-tight">{editingId ? 'Modify Intelligence' : 'New Source Entry'}</h2>
                            <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                                <Plus size={24} className="rotate-45" />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-8 space-y-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Project / Designation</label>
                                <input type="text" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-blue-500/20 text-slate-900 dark:text-white" />
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Target Identity</label>
                                    <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-blue-500/20 text-slate-900 dark:text-white" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Status Protocol</label>
                                    <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-blue-500/20 text-slate-900 dark:text-white">
                                        <option value="New">New Source</option>
                                        <option value="Contacted">Engaged</option>
                                        <option value="Interested">High Potential</option>
                                        <option value="Follow-up">Nurturing</option>
                                        <option value="Closed">Converted</option>
                                        <option value="Rejected">Lost</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email Access</label>
                                    <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-blue-500/20 text-slate-900 dark:text-white" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Secure Phone</label>
                                    <input type="text" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-blue-500/20 text-slate-900 dark:text-white" />
                                </div>
                            </div>
                            
                            {['Admin', 'Manager'].includes(user.role) && (
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Personnel Assignment</label>
                                    <select value={formData.assigned_to} onChange={e => setFormData({...formData, assigned_to: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-blue-500/20 text-slate-900 dark:text-white">
                                        <option value="">Awaiting Assignment</option>
                                        {users.map(u => (
                                            <option key={u.id} value={u.id}>{u.name} — {u.role}</option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            <div className="pt-6 flex justify-end space-x-4 border-t border-slate-100 dark:border-slate-800">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-3 text-sm font-bold text-slate-500 hover:text-slate-700 transition-colors">Discard</button>
                                <button type="submit" className="btn-primary-premium shadow-xl">Confirm Entry</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Leads;
