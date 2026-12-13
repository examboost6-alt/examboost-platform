"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, Filter, Download, Eye, 
  X, Activity, AlertTriangle, User, Calendar, ShieldCheck, Loader2, CheckCircle2, MapPin, FileText, Image as ImageIcon, Trash2
} from "lucide-react";
import { adminFetch } from "@/lib/adminFetch";

export default function AdminAdmissions() {
  const [selectedAdmissionId, setSelectedAdmissionId] = useState<string | null>(null);
  const [admissions, setAdmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [onlyPending, setOnlyPending] = useState(false);
  const [sortBy, setSortBy] = useState<"newest" | "pending" | "alpha">("newest");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchAdmissions = useCallback(async () => {
    setLoading(true);
    try {
      const json = await adminFetch(`/api/admin/admissions?t=${Date.now()}`);
      setAdmissions(json.admissions || []);
    } catch (err) {
      console.error("Failed to fetch admissions:", err);
      setAdmissions([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAdmissions();
  }, [fetchAdmissions]);

  const filteredAdmissions = admissions
    .filter((a) => {
      if (onlyPending && a.status === "Verified") return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        String(a.id).toLowerCase().includes(q) ||
        String(a.name).toLowerCase().includes(q) ||
        String(a.email).toLowerCase().includes(q) ||
        String(a.phone).includes(q) ||
        String(a.exam).toLowerCase().includes(q)
      );
    })
    .sort((a, b) => {
      if (sortBy === "alpha") return String(a.name).localeCompare(String(b.name));
      if (sortBy === "pending") {
        if (a.status === b.status) return 0;
        return a.status === "Verified" ? 1 : -1;
      }
      return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
    });

  const admCard = filteredAdmissions.find((a) => a.authId === selectedAdmissionId) || null;

  const handleSetVerified = async (authId: string, verified: boolean) => {
    setUpdatingId(authId);
    try {
      await adminFetch("/api/admin/admissions", {
        method: "POST",
        body: JSON.stringify({ authId, verified }),
      });
      setAdmissions((prev) =>
        prev.map((a) =>
          a.authId === authId ? { ...a, status: verified ? "Verified" : "Pending" } : a
        )
      );
    } catch (err: any) {
      alert(err.message || "Update failed");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleExportCsv = () => {
    if (filteredAdmissions.length === 0) return;
    const headers = ["Form ID", "Name", "Email", "Phone", "State", "Target Exam", "DOB", "Status", "Applied Date"];
    const rows = filteredAdmissions.map((a) => [
      a.id,
      a.name,
      a.email,
      a.phone,
      a.state,
      a.exam,
      a.dob,
      a.status,
      a.appliedDate,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `examboost-admissions-${Date.now()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-6 pb-8 relative">
      
      {/* Header Area */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 bg-white dark:bg-[#0f172a] p-6 lg:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden">
        {/* Decorative BG element */}
        <div className="absolute right-0 top-0 w-64 h-64 bg-secondary/5 dark:bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-emerald-200 dark:border-emerald-800">
             <Activity className="w-3.5 h-3.5" /> Live Engine
          </div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight mb-2">Admissions Queue</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium text-sm md:text-base max-w-xl leading-relaxed">
            Review submitted student forms. Ensure photo ID verifications strictly match the records before approving exam hall tickets.
          </p>
        </div>
        
        <div className="flex flex-wrap gap-3 relative z-10">
          <button
            type="button"
            onClick={() => setOnlyPending((prev) => !prev)}
            className={`flex items-center gap-2 px-4 py-2.5 border rounded-xl font-bold text-sm shadow-sm transition-colors ${
              onlyPending
                ? "bg-amber-500 text-white border-amber-500"
                : "bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
            }`}
          >
            <Filter className="w-4 h-4" /> {onlyPending ? "Showing Pending Only" : "Filter Pending"}
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl font-bold text-sm shadow-md transition-all"
          >
            <Download className="w-4 h-4" /> Batch Export CSV
          </button>
        </div>
      </div>

      {/* Analytics KPI Dashboard */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Submissions", count: admissions.length.toLocaleString(), desc: "Lifetime applications", icon: FileText, color: "text-primary flex-1", bg: "bg-blue-50 dark:bg-primary/10 border-blue-100 dark:border-primary/20" },
          { label: "Pending Verification", count: admissions.filter(a => a.status === 'Pending').length.toLocaleString(), desc: "Updates in real-time", icon: Eye, color: "text-amber-500", bg: "bg-amber-50 dark:bg-amber-500/10 border-amber-100 dark:border-amber-500/20" },
          { label: "Approved Admissions", count: admissions.filter(a => a.status === 'Verified').length.toLocaleString(), desc: "Identity secured", icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-50 dark:bg-emerald-500/10 border-emerald-100 dark:border-emerald-500/20" },
          { label: "Blocked / Incomplete", count: admissions.filter(a => a.status === 'Incomplete').length.toLocaleString(), desc: "Missing photo docs", icon: AlertTriangle, color: "text-rose-500", bg: "bg-rose-50 dark:bg-rose-500/10 border-rose-100 dark:border-rose-500/20" }
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div 
              initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              key={stat.label} 
              className={`rounded-2xl p-5 border shadow-sm flex flex-col justify-between group transition-colors ${stat.bg}`}
            >
              <div className="flex items-center justify-between mb-4">
                 <div className={`p-2.5 rounded-xl bg-white dark:bg-slate-900 shadow-sm ${stat.color} group-hover:scale-110 transition-transform`}>
                   <Icon className="w-5 h-5" />
                 </div>
              </div>
              <div>
                <h3 className="text-3xl font-black text-slate-800 dark:text-white tracking-tight mb-1">{stat.count}</h3>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-0.5">{stat.label}</p>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">{stat.desc}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Main Table Container */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="bg-white dark:bg-[#0f172a] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden"
      >
        <div className="p-4 md:p-6 border-b border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between md:items-center gap-4 bg-slate-50/50 dark:bg-[#0f172a]/50">
          <div className="relative w-full lg:w-[480px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Form ID (e.g., ADM-659), Name, or Phone..." 
              className="w-full pl-12 pr-4 py-2.5 bg-white dark:bg-[#020617] border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:border-primary text-sm font-bold text-slate-800 dark:text-slate-100 transition-colors shadow-sm"
            />
          </div>
          
          <div className="flex items-center gap-3">
             <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Sort By:</span>
             <select
               value={sortBy}
               onChange={(e) => setSortBy(e.target.value as any)}
               className="bg-transparent border-0 font-bold text-sm text-slate-700 dark:text-slate-300 outline-none cursor-pointer"
             >
                <option value="newest">Newest First</option>
                <option value="pending">Pending Verification</option>
                <option value="alpha">Alphabetical A-Z</option>
             </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-white dark:bg-[#0f172a] border-b border-slate-200 dark:border-slate-800 text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                <th className="p-5 pl-8 w-10">
                   <input type="checkbox" className="rounded text-secondary focus:ring-secondary cursor-pointer" />
                </th>
                <th className="p-5">Student Information</th>
                <th className="p-5">Geo Tracking</th>
                <th className="p-5">Target Course</th>
                <th className="p-5">KYC Documents</th>
                <th className="p-5">Verification</th>
                <th className="p-5 pr-8 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-sm">
              {loading ? (
                <tr>
                   <td colSpan={7} className="p-8 text-center text-slate-500 font-bold">
                       <Loader2 className="w-8 h-8 animate-spin mx-auto mb-2 text-secondary" />
                       Loading Admissions Engine...
                   </td>
                </tr>
              ) : filteredAdmissions.map((adm) => (
                <tr key={adm.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors group">
                  <td className="p-5 pl-8">
                     <input type="checkbox" className="rounded text-secondary focus:ring-secondary cursor-pointer border-slate-300 dark:border-slate-600" />
                  </td>
                  <td className="p-5">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black shrink-0 border-2 ${adm.photo ? 'border-emerald-200 bg-emerald-50 text-emerald-600 dark:border-emerald-900/50 dark:bg-emerald-900/20' : 'border-rose-100 bg-rose-50 text-rose-500 dark:border-rose-900/30 dark:bg-rose-900/10 text-rose-400'}`}>
                        {adm.photo ? <ImageIcon className="w-5 h-5"/> : <AlertTriangle className="w-5 h-5"/>}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-900 dark:text-slate-100 text-base">{adm.name}</span>
                        <div className="flex items-center gap-2 mt-0.5">
                           <span className="font-mono text-[10px] font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">{adm.id}</span>
                           <span className="text-xs font-semibold text-slate-500">{adm.phone}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-5">
                    <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300 font-semibold">
                       <MapPin className="w-4 h-4 text-slate-400"/> {adm.state}
                    </div>
                  </td>
                  <td className="p-5">
                    <span className="inline-flex items-center px-2.5 py-1.5 bg-blue-50 text-blue-700 border border-blue-100 dark:bg-primary/10 dark:text-primary dark:border-primary/20 rounded-lg font-bold text-[11px] uppercase tracking-wide">
                       {adm.exam}
                    </span>
                  </td>
                  <td className="p-5">
                    {adm.photo ? (
                      <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold text-xs uppercase tracking-wide">
                        <CheckCircle2 className="w-4 h-4"/> Photo 
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-rose-600 dark:text-rose-500 font-bold text-xs uppercase tracking-wide">
                        <X className="w-4 h-4"/> Missing 
                      </span>
                    )}
                  </td>
                  <td className="p-5">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2">
                        <div className={`w-2.5 h-2.5 rounded-full shadow-sm ${
                          adm.status === 'Verified' ? 'bg-emerald-500 shadow-emerald-500/50 border border-emerald-400' : 
                          adm.status === 'Pending' ? 'bg-amber-500 shadow-amber-500/50 border border-amber-400' : 'bg-rose-500 shadow-rose-500/50 border border-rose-400'
                        }`} />
                        <span className="font-bold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider">{adm.status}</span>
                      </div>
                      <span className={`text-[10px] font-bold text-slate-400 dark:text-slate-500 flex items-center gap-1`}>
                        <Calendar className="w-3 h-3" /> {adm.appliedDate}
                      </span>
                    </div>
                  </td>
                  <td className="p-5 pr-8 text-right">
                      <button 
                        onClick={() => setSelectedAdmissionId(adm.authId)}
                        className="text-white hover:text-white bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 transition-colors py-2 px-4 rounded-xl font-bold flex items-center gap-2 ml-auto shadow-sm"
                        title="Review Form & Docs"
                      >
                        <Eye className="w-4 h-4" /> Review
                      </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-5 md:p-6 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center text-xs font-bold uppercase tracking-widest text-slate-400 bg-white dark:bg-[#0f172a]">
           <span>Showing {filteredAdmissions.length} of {admissions.length} applications</span>
        </div>
      </motion.div>

      {/* Profile Viewer Drawer */}
      <AnimatePresence>
         {selectedAdmissionId !== null && admCard && (
            <>
               <motion.div 
                 initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                 className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100]"
                 onClick={() => setSelectedAdmissionId(null)}
               />
               <motion.div 
                 initial={{ x: '100%', boxShadow: '-20px 0 50px rgba(0,0,0,0)' }} 
                 animate={{ x: 0, boxShadow: '-20px 0 50px rgba(0,0,0,0.1)' }} 
                 exit={{ x: '100%', boxShadow: '-20px 0 50px rgba(0,0,0,0)' }}
                 transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                 className="fixed right-0 top-0 bottom-0 w-full md:w-[500px] bg-white dark:bg-[#0f172a] z-[110] border-l border-slate-200 dark:border-slate-800 flex flex-col h-screen"
               >
                 {/* Drawer Header */}
                 <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-[#0f172a]/80 shrink-0">
                    <div>
                      <h2 className="text-xl font-black text-slate-900 dark:text-white">Admission Details</h2>
                      <p className="font-mono text-xs font-bold text-slate-400 mt-1">{admCard.id}</p>
                    </div>
                    <button 
                      onClick={() => setSelectedAdmissionId(null)}
                      className="p-2.5 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 transition-colors text-slate-500"
                    >
                      <X className="w-5 h-5"/>
                    </button>
                 </div>

                 {/* Drawer Content */}
                 <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 custom-scrollbar">
                    
                    {/* Student Identity Card visual */}
                    <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-3xl p-1 shadow-xl shadow-indigo-500/20">
                       <div className="bg-white dark:bg-slate-900 rounded-[22px] p-6 relative overflow-hidden">
                          <img src="/grid-pattern.svg" className="absolute inset-0 opacity-5" alt="Background" />
                          <div className="flex justify-between items-start mb-6 border-b border-slate-100 dark:border-slate-800 pb-4 relative z-10">
                            <div>
                               <div className="text-[10px] font-black uppercase text-secondary tracking-widest bg-indigo-50 dark:bg-indigo-900/30 dark:text-secondary px-2.5 py-1 rounded inline-block mb-1">Official Test Hall Ticket Data</div>
                               <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">{admCard.name}</h3>
                            </div>
                          </div>
                          <div className="flex gap-6 relative z-10">
                             <div className={`w-24 h-28 rounded-xl shrink-0 flex items-center justify-center overflow-hidden border-2 border-slate-100 dark:border-slate-800 ${!admCard.photo ? 'bg-slate-50 dark:bg-slate-800/50' : ''}`}>
                               {!admCard.photoUrl ? <User className="w-8 h-8 text-slate-300"/> : (
                                 <img src={admCard.photoUrl} className="w-full h-full object-cover" alt="Student ID Photo"/>
                               )}
                             </div>
                             <div className="flex-1 grid gap-4 grid-cols-2">
                                <div>
                                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Target Exam</p>
                                  <p className="font-bold text-sm text-slate-800 dark:text-slate-200">{admCard.exam}</p>
                                </div>
                                <div>
                                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Auth ID</p>
                                  <p className="font-mono font-bold text-sm text-slate-800 dark:text-slate-200">{admCard.authId}</p>
                                </div>
                                <div className="col-span-2">
                                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Date of Birth</p>
                                  <p className="font-bold text-sm text-slate-800 dark:text-slate-200">{admCard.dob}</p>
                                </div>
                             </div>
                          </div>
                       </div>
                    </div>

                    {/* Detailed Data Blocks */}
                    <div className="space-y-6">
                       <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-slate-800 pb-2">Contact & Location</h4>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="bg-slate-50 dark:bg-slate-800/30 p-4 rounded-2xl border border-slate-100 dark:border-slate-800/60">
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Email Address</span>
                            <span className="font-bold text-sm select-all">{admCard.email}</span>
                          </div>
                          <div className="bg-slate-50 dark:bg-slate-800/30 p-4 rounded-2xl border border-slate-100 dark:border-slate-800/60">
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Phone Number</span>
                            <span className="font-bold text-sm select-all">{admCard.phone}</span>
                          </div>
                          <div className="col-span-1 md:col-span-2 bg-slate-50 dark:bg-slate-800/30 p-4 rounded-2xl border border-slate-100 dark:border-slate-800/60">
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Registered State</span>
                            <span className="font-bold text-sm flex items-center gap-2"><MapPin className="w-4 h-4 text-slate-400"/> {admCard.state}</span>
                          </div>
                       </div>
                    </div>

                    <div className="space-y-6">
                       <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-slate-800 pb-2">Admin Notes (Internal)</h4>
                       <textarea 
                          placeholder="Add verification notes here... (Not visible to student)"
                          className="w-full bg-slate-50 dark:bg-slate-800/30 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 min-h-[100px] text-sm font-medium outline-none focus:border-primary resize-none shadow-inner"
                       ></textarea>
                    </div>

                 </div>

                 {/* Drawer Footer Actions */}
                 <div className="px-6 py-5 border-t border-slate-200 dark:border-slate-800 flex gap-3 bg-white dark:bg-[#0f172a] shrink-0">
                    <button
                      type="button"
                      disabled={updatingId === admCard.authId}
                      onClick={() => handleSetVerified(admCard.authId, true)}
                      className="flex-1 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-60 text-white font-bold py-3.5 rounded-xl transition-all shadow-md shadow-emerald-500/20 flex items-center justify-center gap-2"
                    >
                       <ShieldCheck className="w-5 h-5"/> {admCard.status === "Verified" ? "Verified" : "Verify Form"}
                    </button>
                    <button
                      type="button"
                      onClick={handleExportCsv}
                      className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold px-5 rounded-xl transition-colors shrink-0"
                      title="Export CSV"
                    >
                       <Download className="w-5 h-5"/>
                    </button>
                    <button
                      type="button"
                      disabled={updatingId === admCard.authId}
                      onClick={() => handleSetVerified(admCard.authId, false)}
                      className="bg-rose-50 hover:bg-rose-100 dark:bg-rose-500/10 dark:hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 font-bold px-5 rounded-xl transition-colors shrink-0"
                      title="Mark Pending / Unverified"
                    >
                       <Trash2 className="w-5 h-5"/>
                    </button>
                 </div>
               </motion.div>
            </>
         )}
      </AnimatePresence>

    </div>
  );
}
