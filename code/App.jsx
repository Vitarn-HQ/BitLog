import React, { useState } from 'react';
import { Shield, Box, Truck, MapPin, CheckCircle, Database, Search, Activity, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [batchId, setBatchId] = useState('');
  const [result, setResult] = useState(null);

  const handleSearch = () => {
    setResult({
      id: "BATCH-9021",
      name: "Vitar-C Forte",
      origin: "Mumbai, India",
      steps: [
        { loc: "Manufacturing", date: "Jan 10", status: "Verified" },
        { loc: "Distribution", date: "Feb 15", status: "Verified" },
        { loc: "Pharmacy", date: "Mar 22", status: "Verified" }
      ]
    });
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans flex">
      {/* Sidebar */}
      <aside className="w-72 bg-slate-900 text-slate-400 flex flex-col p-8 gap-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
            <Database className="text-white" size={24} />
          </div>
          <span className="text-xl font-bold text-white tracking-tighter">BitLog</span>
        </div>

        <nav className="flex flex-col gap-2">
          <button className="flex items-center gap-3 p-3 bg-white/5 text-white rounded-xl font-bold text-xs uppercase tracking-widest">
            <Search size={16} /> Batch Verification
          </button>
          <button className="flex items-center gap-3 p-3 hover:bg-white/5 rounded-xl transition font-bold text-xs uppercase tracking-widest">
            <Truck size={16} /> Logistics Map
          </button>
          <button className="flex items-center gap-3 p-3 hover:bg-white/5 rounded-xl transition font-bold text-xs uppercase tracking-widest">
            <Shield size={16} /> Integrity Audits
          </button>
        </nav>

        <div className="mt-auto p-5 bg-blue-900/20 rounded-3xl border border-blue-500/20">
          <div className="flex items-center gap-2 mb-2 text-blue-400">
            <Lock size={16} />
            <span className="text-[10px] font-bold uppercase">Chain-Link Active</span>
          </div>
          <p className="text-[10px] text-blue-200/50 leading-relaxed italic">
            Pharmaceutical ledger is synced with the decentralized health network.
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-24 bg-white border-b border-slate-100 px-10 flex items-center justify-between">
          <div className="relative w-96">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"><Search size={18} /></div>
            <input 
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm outline-none focus:ring-2 ring-blue-500/10 transition"
              placeholder="Enter Batch ID (e.g. BATCH-9021)..."
              value={batchId}
              onChange={(e) => setBatchId(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
          </div>
          <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div> Node: 0x82...f2
          </div>
        </header>

        <section className="p-10 flex-1 overflow-y-auto">
          <AnimatePresence mode='wait'>
            {result ? (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto space-y-8">
                <div className="flex justify-between items-end">
                  <div>
                    <h2 className="text-3xl font-black text-slate-900 tracking-tight">{result.name}</h2>
                    <p className="text-sm text-slate-500">Global Batch ID: {result.id}</p>
                  </div>
                  <div className="flex items-center gap-2 text-emerald-600 font-bold bg-emerald-50 px-4 py-2 rounded-full border border-emerald-100">
                    <CheckCircle size={18} /> AUTHENTICATED
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 flex flex-col gap-6">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                      <MapPin size={16} /> Supply Chain Journey
                    </h3>
                    <div className="relative space-y-8 pl-8 border-l-2 border-slate-50">
                      {result.steps.map((step, i) => (
                        <div key={i} className="relative">
                          <div className="absolute -left-[41px] top-1 w-4 h-4 bg-white border-4 border-blue-600 rounded-full"></div>
                          <p className="text-sm font-bold text-slate-900">{step.loc}</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase">{step.date} • {step.status}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-blue-600 p-8 rounded-[40px] text-white shadow-xl shadow-blue-600/20">
                      <h3 className="text-xs font-bold uppercase tracking-widest mb-4">Origin Verified</h3>
                      <p className="text-lg font-bold">{result.origin}</p>
                      <div className="mt-6 pt-6 border-t border-blue-400 flex justify-between items-center text-[10px] font-mono opacity-60">
                        <span>SHA-256 SIGNATURE</span>
                        <span>0x4290...e2d</span>
                      </div>
                    </div>
                    <div className="bg-white p-8 rounded-[40px] border border-slate-100 flex flex-col gap-4">
                      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Quality Assurance</h3>
                      <div className="flex justify-between items-center text-sm font-bold">
                        <span>Storage Temp</span>
                        <span className="text-emerald-500">4.2°C (Optimal)</span>
                      </div>
                      <div className="flex justify-between items-center text-sm font-bold">
                        <span>Integrity</span>
                        <span className="text-emerald-500">100%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-300 gap-6">
                <Box size={80} className="opacity-20" />
                <p className="font-bold uppercase tracking-widest text-xs">Enter a Batch ID to begin verification</p>
              </div>
            )}
          </AnimatePresence>
        </section>
      </main>
    </div>
  );
}

export default App;
