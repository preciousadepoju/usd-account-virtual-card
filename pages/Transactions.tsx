
import React, { useState } from 'react';

const Transactions: React.FC = () => {
  const [activeTab, setActiveTab] = useState('All');

  return (
    <div className="p-4 sm:p-8 max-w-6xl mx-auto space-y-8 animate-in slide-in-from-bottom-2 duration-500">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-4xl font-black tracking-tighter">Transaction Log</h1>
            <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-black rounded-lg">Live</span>
          </div>
          <p className="text-slate-500 font-medium">Detailed record of all your incoming and outgoing funds.</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 h-12 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-2xl text-sm font-black shadow-sm hover:bg-slate-50 transition-all">
            <span className="material-symbols-outlined text-lg">calendar_month</span>
            Oct 2023
          </button>
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 h-12 bg-primary text-white rounded-2xl text-sm font-black shadow-lg shadow-primary/20 hover:opacity-95 transition-all">
            <span className="material-symbols-outlined text-lg">download</span>
            Statement
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        {['All', 'Inflows', 'Outflows', 'Card Payments', 'Internal'].map((tab) => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`whitespace-nowrap px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all
              ${activeTab === tab 
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-lg' 
                : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'}
            `}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2.5rem] shadow-sm overflow-hidden">
        {/* Search & Filter Bar */}
        <div className="p-6 sm:p-8 flex flex-col md:flex-row justify-between items-center gap-6 bg-slate-50/50 dark:bg-slate-800/30">
          <div className="w-full md:w-96 relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
            <input 
              type="text" 
              placeholder="Search by merchant, ref, or amount..."
              className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-800 border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-primary/10 shadow-sm transition-all"
            />
          </div>
          <div className="flex gap-4 w-full md:w-auto overflow-x-auto">
            <FilterChip label="Success" icon="check_circle" active />
            <FilterChip label="Pending" icon="pending" />
            <FilterChip label="Failed" icon="error" />
          </div>
        </div>

        {/* List View - Desktop Table */}
        <div className="overflow-x-auto hidden md:block">
          <table className="w-full text-left">
            <thead className="bg-slate-50/30 dark:bg-slate-800/20 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
              <tr>
                <th className="px-8 py-5">Timestamp</th>
                <th className="px-8 py-5">Merchant Details</th>
                <th className="px-8 py-5 text-right">Amount (USD)</th>
                <th className="px-8 py-5 text-center">Reference</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <TxRow date="Oct 24, 2023" merchant="Upwork Global Inc." category="Freelance Withdrawal" amount="+$2,500.00" status="success" refId="REF-9938-12" />
              <TxRow date="Oct 22, 2023" merchant="Amazon Web Services" category="Cloud Infrastructure" amount="-$124.50" status="success" refId="AWS-PO-922" />
              <TxRow date="Oct 21, 2023" merchant="Adekunle Johnson" category="UI Design Contract" amount="-$1,200.00" status="pending" refId="PAY-8822-01" />
              <TxRow date="Oct 20, 2023" merchant="Adobe Systems" category="Creative Cloud" amount="-$52.99" status="failed" refId="AD-1192-22" />
              <TxRow date="Oct 19, 2023" merchant="Turing Inc." category="Consulting Fee" amount="+$8,400.00" status="success" refId="TRG-8812-P" />
            </tbody>
          </table>
        </div>

        {/* List View - Mobile Cards */}
        <div className="md:hidden divide-y divide-slate-50 dark:divide-slate-800">
          <MobileTxCard date="Oct 24" merchant="Upwork Global Inc." amount="+$2,500.00" status="success" />
          <MobileTxCard date="Oct 22" merchant="Amazon Web Services" amount="-$124.50" status="success" />
          <MobileTxCard date="Oct 21" merchant="Adekunle Johnson" amount="-$1,200.00" status="pending" />
          <MobileTxCard date="Oct 20" merchant="Adobe Systems" amount="-$52.99" status="failed" />
        </div>
      </div>
    </div>
  );
};

const FilterChip = ({ label, icon, active }: any) => (
  <button className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-widest whitespace-nowrap transition-all
    ${active 
      ? 'bg-primary text-white shadow-md' 
      : 'bg-white dark:bg-slate-800 text-slate-400 border border-slate-100 dark:border-slate-800 hover:border-slate-300'
    }
  `}>
    <span className="material-symbols-outlined text-[16px]">{icon}</span>
    {label}
  </button>
);

const TxRow = ({ date, merchant, category, amount, status, refId }: any) => (
  <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 group cursor-pointer transition-colors">
    <td className="px-8 py-7">
      <p className="text-[13px] font-black text-slate-900 dark:text-white">{date}</p>
      <p className="text-[11px] font-bold text-slate-400 mt-1 uppercase tracking-tighter">14:32 PM UTC</p>
    </td>
    <td className="px-8 py-7">
      <div className="flex items-center gap-4">
        <div className="size-11 rounded-2xl bg-slate-50 dark:bg-slate-800 text-slate-500 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
          <span className="material-symbols-outlined text-xl">account_balance</span>
        </div>
        <div>
          <p className="text-sm font-black text-slate-900 dark:text-white leading-tight">{merchant}</p>
          <p className="text-[11px] font-medium text-slate-400 mt-1 italic">{category}</p>
        </div>
      </div>
    </td>
    <td className={`px-8 py-7 text-right font-black text-base tabular-nums ${amount.startsWith('+') ? 'text-success' : 'text-slate-900 dark:text-white'}`}>
      {amount}
    </td>
    <td className="px-8 py-7 text-center">
      <div className="flex flex-col items-center gap-1.5">
        <code className="text-[10px] font-mono text-slate-400 font-bold bg-slate-50 dark:bg-slate-800 px-2 py-0.5 rounded-md">{refId}</code>
        <span className={`text-[9px] font-black uppercase tracking-widest ${status === 'success' ? 'text-success' : status === 'pending' ? 'text-warning' : 'text-danger'}`}>
          {status}
        </span>
      </div>
    </td>
  </tr>
);

const MobileTxCard = ({ merchant, date, amount, status }: any) => (
  <div className="p-6 flex items-center justify-between hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
    <div className="flex items-center gap-4">
      <div className="size-10 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center text-slate-500">
        <span className="material-symbols-outlined text-lg">receipt</span>
      </div>
      <div>
        <p className="text-sm font-black text-slate-900 dark:text-white leading-tight">{merchant}</p>
        <p className="text-[11px] font-bold text-slate-400">{date}</p>
      </div>
    </div>
    <div className="text-right">
      <p className={`text-sm font-black leading-tight ${amount.startsWith('+') ? 'text-success' : 'text-slate-900 dark:text-white'}`}>
        {amount}
      </p>
      <span className={`text-[9px] font-black uppercase tracking-widest ${status === 'success' ? 'text-success' : 'text-warning'}`}>
        {status}
      </span>
    </div>
  </div>
);

export default Transactions;
