
import React from 'react';

const ComponentsDemo: React.FC = () => {
  return (
    <div className="p-4 sm:p-12 max-w-7xl mx-auto space-y-12">
      <header className="space-y-4">
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest rounded-lg ring-1 ring-primary/20">System v2.4</span>
        </div>
        <h1 className="text-5xl sm:text-7xl font-black tracking-tighter leading-none">UI Component System</h1>
        <p className="text-xl text-slate-500 max-w-2xl font-medium">A rigorous design language for production USD banking interfaces. Built for trust, scale, and high-fidelity interactions.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <section className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8 sm:p-12 shadow-sm">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-2xl font-black uppercase tracking-tight">Action Elements</h2>
            <span className="text-[10px] font-mono text-slate-400">Buttons & States</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
            <div className="space-y-6">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Primary</p>
              <button className="w-full h-12 bg-primary text-white font-bold rounded-2xl shadow-lg hover:-translate-y-0.5 transition-all">Solid Indigo</button>
              <button className="w-full h-12 bg-primary/10 text-primary font-bold rounded-2xl hover:bg-primary/20 transition-all">Ghost Indigo</button>
              <button className="w-full h-12 bg-slate-100 text-slate-400 font-bold rounded-2xl cursor-not-allowed">Disabled</button>
            </div>
            <div className="space-y-6">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Functional</p>
              <button className="w-full h-12 border-2 border-primary text-primary font-bold rounded-2xl hover:bg-primary hover:text-white transition-all">Outlined</button>
              <button className="w-full h-12 bg-slate-50 text-slate-700 font-bold rounded-2xl hover:bg-slate-100 transition-all">Soft Gray</button>
              <div className="flex gap-2">
                <button className="flex-1 h-12 bg-white border border-slate-200 rounded-2xl flex items-center justify-center text-slate-500"><span className="material-symbols-outlined">more_horiz</span></button>
                <button className="flex-1 h-12 bg-white border border-slate-200 rounded-2xl flex items-center justify-center text-slate-500"><span className="material-symbols-outlined">download</span></button>
              </div>
            </div>
            <div className="space-y-6">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Danger</p>
              <button className="w-full h-12 bg-danger text-white font-bold rounded-2xl shadow-danger/20 shadow-lg">Sharp Red</button>
              <button className="w-full h-12 border-2 border-danger text-danger font-bold rounded-2xl hover:bg-danger/5 transition-all">Red Ghost</button>
              <div className="p-4 bg-danger/5 border border-danger/10 rounded-2xl italic text-[10px] font-bold text-danger leading-relaxed">
                High-intent actions should use sharp red with consistent contrast.
              </div>
            </div>
          </div>
        </section>

        <section className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8 sm:p-12 shadow-sm">
           <div className="flex justify-between items-center mb-10">
            <h2 className="text-2xl font-black uppercase tracking-tight">Status</h2>
            <span className="text-[10px] font-mono text-slate-400">Pills</span>
          </div>
          <div className="space-y-4">
             <Badge label="Completed" color="success" pulse />
             <Badge label="Processing" color="warning" pulse />
             <Badge label="Terminated" color="danger" />
             <Badge label="Inactive" color="slate" />
          </div>
        </section>
      </div>

      <section className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-12 shadow-sm">
        <h2 className="text-2xl font-black mb-10 uppercase tracking-tight">Design Foundations</h2>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-12">
          <TypeScale weight="900" label="Black 900" />
          <TypeScale weight="700" label="Bold 700" />
          <TypeScale weight="500" label="Medium 500" />
          <TypeScale weight="400" label="Regular 400" />
        </div>
        <div className="mt-12 p-8 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-700">
           <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
             Our design system prioritizes <strong className="text-primary dark:text-white">Inter</strong> for its clarity in financial data. 
             The grid is built on a rigid 8px system ensuring vertical and horizontal rhythm across all viewports.
             Colors are curated to signify trust (Indigo), Growth (Emerald), and Caution (Amber).
           </p>
        </div>
      </section>
    </div>
  );
};

const Badge = ({ label, color, pulse }: { label: string, color: string, pulse?: boolean }) => (
  <div className={`flex items-center justify-between p-4 rounded-2xl ${color === 'success' ? 'bg-success/5 text-success' : color === 'warning' ? 'bg-warning/5 text-warning' : color === 'danger' ? 'bg-danger/5 text-danger' : 'bg-slate-100 text-slate-500'}`}>
    <div className="flex items-center gap-3">
      <div className={`w-2.5 h-2.5 rounded-full ${color === 'success' ? 'bg-success' : color === 'warning' ? 'bg-warning' : color === 'danger' ? 'bg-danger' : 'bg-slate-500'} ${pulse ? 'animate-pulse' : ''}`}></div>
      <span className="text-sm font-black uppercase tracking-widest">{label}</span>
    </div>
    <span className="text-[10px] font-mono font-bold opacity-50 uppercase tracking-tighter">bg-{color}/10</span>
  </div>
);

const TypeScale = ({ weight, label }: { weight: string, label: string }) => (
  <div className="space-y-2">
    <p className="text-6xl" style={{ fontWeight: weight }}>Aa</p>
    <p className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">{label}</p>
  </div>
);

export default ComponentsDemo;
