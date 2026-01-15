
import React from 'react';

const AccountDetails: React.FC = () => {
  return (
    <div className="p-4 sm:p-8 max-w-5xl mx-auto space-y-8">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight">USD Account Details</h1>
            <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-black rounded-full flex items-center gap-1.5 uppercase tracking-widest ring-1 ring-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Active
            </span>
          </div>
          <p className="text-slate-500 font-medium">FDIC Insured via Evolve Bank & Trust • No hidden monthly fees</p>
        </div>
        <div className="flex gap-3">
          <DetailHeaderButton icon="download" label="Statement" />
          <DetailHeaderButton icon="share" label="Share" primary />
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center bg-slate-50/30">
              <h3 className="font-bold text-lg">Banking Details</h3>
              <span className="material-symbols-outlined text-primary/40">verified_user</span>
            </div>
            
            <BankingRow label="Beneficiary Name" value="ADEKUNLE GOLD BUSINESS VENTURES" />
            <BankingRow label="Bank Name" value="Evolve Bank & Trust" />
            <BankingRow label="Account Number" value="4092 1108 5562 001" isMono highlight />
            <div className="grid grid-cols-2">
              <BankingRow label="Routing (ACH)" value="084311029" noFullWidth />
              <BankingRow label="Routing (Wire)" value="084311029" noFullWidth />
            </div>
            <BankingRow label="Bank Address" value="6070 Poplar Ave, Suite 200, Memphis, TN 38119, USA" isSmall />
          </div>

          <div className="bg-primary/5 dark:bg-primary/10 rounded-3xl border border-primary/10 p-8 space-y-6">
             <div className="flex items-center gap-3 text-primary">
                <span className="material-symbols-outlined">info</span>
                <h3 className="font-bold">How to use these details</h3>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <InstructionBlock title="For US Platforms" text="Use ACH details for Upwork, Deel, PayPal, or Stripe. Payments typically arrive in 1-2 business days." />
               <InstructionBlock title="International Wires" text="Use Wire routing for direct bank-to-bank international transfers. Note that intermediary bank fees may apply." />
             </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/20 rounded-3xl p-6">
            <div className="flex items-center gap-3 text-amber-700 dark:text-amber-400 mb-4">
              <span className="material-symbols-outlined text-xl">gavel</span>
              <h3 className="font-black text-xs uppercase tracking-widest">Compliance Notice</h3>
            </div>
            <ul className="space-y-4">
              <ComplianceItem text="Transactions from cryptocurrency exchanges are strictly prohibited." />
              <ComplianceItem text="Only receive funds in your registered business name." />
              <ComplianceItem text="Incoming wires from sanctioned countries will be rejected." />
            </ul>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8 text-center shadow-sm">
            <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-900/20 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-600">
              <span className="material-symbols-outlined text-4xl">shield_with_heart</span>
            </div>
            <h3 className="font-bold text-base mb-2">Bank-Grade Security</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">Your funds are protected by 256-bit encryption and FDIC insurance up to $250,000.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const DetailHeaderButton = ({ icon, label, primary }: { icon: string, label: string, primary?: boolean }) => (
  <button className={`
    px-6 h-12 rounded-2xl text-sm font-bold flex items-center gap-2 transition-all active:scale-95
    ${primary ? 'bg-primary text-white shadow-lg' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700'}
  `}>
    <span className="material-symbols-outlined text-xl">{icon}</span>
    {label}
  </button>
);

const BankingRow = ({ label, value, isMono, highlight, noFullWidth, isSmall }: { label: string, value: string, isMono?: boolean, highlight?: boolean, noFullWidth?: boolean, isSmall?: boolean }) => (
  <div className={`
    px-8 py-6 flex items-center justify-between group hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors border-b border-slate-50 dark:border-slate-800 last:border-0
    ${noFullWidth ? 'border-r last:border-r-0' : ''}
  `}>
    <div>
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">{label}</p>
      <p className={`font-bold leading-tight ${isMono ? 'font-mono' : ''} ${highlight ? 'text-xl text-primary dark:text-accent-indigo' : 'text-sm'} ${isSmall ? 'text-xs' : ''}`}>
        {value}
      </p>
    </div>
    <button className="p-2.5 rounded-xl text-primary bg-primary/5 opacity-0 group-hover:opacity-100 transition-all hover:bg-primary hover:text-white">
      <span className="material-symbols-outlined text-lg">content_copy</span>
    </button>
  </div>
);

const InstructionBlock = ({ title, text }: { title: string, text: string }) => (
  <div className="space-y-2">
    <h4 className="text-sm font-black text-primary uppercase tracking-tight">{title}</h4>
    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">{text}</p>
  </div>
);

const ComplianceItem = ({ text }: { text: string }) => (
  <li className="flex gap-3 text-[11px] text-amber-800/80 dark:text-amber-300/80 font-bold leading-relaxed">
    <span className="text-amber-500">•</span>
    {text}
  </li>
);

export default AccountDetails;
