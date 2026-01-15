
import React from 'react';
import { Transaction } from '../types';

const MOCK_TRANSACTIONS: Transaction[] = [
  { id: '1', merchant: 'Upwork Global Inc.', category: 'Freelance Income', date: 'Oct 24, 2023', time: '14:32 PM', amount: 2450.00, status: 'success', type: 'inflow', icon: 'work', ref: '93847291' },
  { id: '2', merchant: 'AWS Cloud Services', category: 'Technology', date: 'Oct 22, 2023', time: '09:15 AM', amount: -142.10, status: 'success', type: 'outflow', icon: 'cloud', ref: 'AWS-9902' },
  { id: '3', merchant: 'Google Workspace', category: 'Software', date: 'Oct 20, 2023', time: '18:45 PM', amount: -12.00, status: 'pending', type: 'outflow', icon: 'mail', ref: 'GW-8822' },
  { id: '4', merchant: 'Adobe Creative Cloud', category: 'Design Tools', date: 'Oct 18, 2023', time: '10:00 AM', amount: -52.99, status: 'success', type: 'outflow', icon: 'brush', ref: 'AD-1100' },
];

const Dashboard: React.FC = () => {
  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-6 lg:space-y-10 animate-in fade-in duration-700">
      {/* Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        {/* Main Balance Card */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2.5rem] p-8 sm:p-12 shadow-sm flex flex-col justify-between overflow-hidden relative group">
          <div className="absolute -right-20 -top-20 size-[300px] bg-primary/5 rounded-full blur-3xl pointer-events-none group-hover:bg-primary/10 transition-colors duration-1000"></div>
          
          <div className="relative z-10 flex justify-between items-start">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Total Balance</span>
                <span className="material-symbols-outlined text-sm text-slate-300">info</span>
              </div>
              <h1 className="text-5xl sm:text-7xl font-black text-primary dark:text-white leading-none tracking-tighter tabular-nums">
                $42,850.20
              </h1>
              <div className="mt-8 flex flex-wrap gap-3">
                <div className="px-4 py-2 bg-success/10 text-success text-[11px] font-black rounded-full flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">trending_up</span>
                  +12.4% This Month
                </div>
                <div className="px-4 py-2 bg-slate-50 dark:bg-slate-800 text-slate-500 text-[11px] font-black rounded-full">
                  Business Vault
                </div>
              </div>
            </div>
            <div className="hidden sm:flex size-14 bg-slate-50 dark:bg-slate-800 rounded-2xl items-center justify-center text-primary group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-3xl font-bold">account_balance</span>
            </div>
          </div>
          
          <div className="relative z-10 mt-12 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
            <BalanceDetail label="Account No." value="40921108556" mono copy />
            <BalanceDetail label="Routing No." value="021000021" mono copy />
            <BalanceDetail label="Bank" value="Evolve Bank" />
            <BalanceDetail label="Account Status" value="Verified" status="success" />
          </div>
        </div>

        {/* Action Grid */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="flex-1 bg-primary text-white rounded-[2.5rem] p-8 shadow-2xl shadow-primary/20 relative overflow-hidden group flex flex-col justify-center">
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none group-hover:scale-125 transition-transform duration-700">
               <span className="material-symbols-outlined text-[120px]">send_money</span>
            </div>
            <h3 className="text-2xl font-black leading-tight mb-2">Send &<br/>Receive Globally</h3>
            <p className="text-white/60 text-sm font-medium mb-8">Instant USD to anyone, anywhere in the world.</p>
            <button className="w-full bg-white text-primary py-4 rounded-2xl font-black text-[13px] uppercase tracking-widest hover:bg-slate-50 active:scale-[0.98] transition-all">
              Initiate Transfer
            </button>
          </div>
          <div className="flex flex-wrap gap-4">
             <QuickAction icon="add_card" label="Issue Card" color="success" />
             <QuickAction icon="swap_horiz" label="Convert" color="warning" />
          </div>
        </div>
      </div>

      {/* Stats & Trends Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard label="Monthly Inflow" value="$12,450.00" trend="+15%" icon="arrow_downward" color="success" />
        <MetricCard label="Monthly Spending" value="$3,120.45" trend="-2%" icon="arrow_upward" color="danger" />
        <MetricCard label="Virtual Cards" value="3 Active" icon="credit_card" color="primary" />
        <MetricCard label="Savings Goal" value="84%" icon="ads_click" color="warning" />
      </div>

      {/* Transaction Table Responsive */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2.5rem] shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-black tracking-tight">Recent Activity</h2>
            <p className="text-xs font-medium text-slate-400 mt-1">Real-time update of your global transactions</p>
          </div>
          <button className="px-6 py-2 text-xs font-black text-primary hover:bg-primary/5 rounded-xl transition-colors">View All History</button>
        </div>

        {/* Responsive Table / List */}
        <div className="p-2 sm:p-0">
          <div className="hidden sm:block overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50/50 dark:bg-slate-800/50 text-[10px] uppercase tracking-[0.2em] font-black text-slate-400">
                <tr>
                  <th className="px-8 py-5">Merchant / Entity</th>
                  <th className="px-8 py-5">Date</th>
                  <th className="px-8 py-5">Status</th>
                  <th className="px-8 py-5 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {MOCK_TRANSACTIONS.map((tx) => (
                  <TransactionRow key={tx.id} tx={tx} />
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile List View */}
          <div className="sm:hidden space-y-2 p-2">
            {MOCK_TRANSACTIONS.map((tx) => (
              <div key={tx.id} className="bg-slate-50/50 dark:bg-slate-800/50 rounded-2xl p-4 flex items-center justify-between border border-transparent active:border-primary/20 transition-all">
                <div className="flex items-center gap-3">
                  <div className="size-10 bg-white dark:bg-slate-700 rounded-xl flex items-center justify-center shadow-sm">
                    <span className="material-symbols-outlined text-lg text-slate-500">{tx.icon}</span>
                  </div>
                  <div>
                    <p className="text-sm font-black text-slate-900 dark:text-white truncate max-w-[120px]">{tx.merchant}</p>
                    <p className="text-[10px] font-bold text-slate-400">{tx.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-black ${tx.amount > 0 ? 'text-success' : 'text-slate-900 dark:text-white'}`}>
                    {tx.amount > 0 ? '+' : ''}${Math.abs(tx.amount).toLocaleString()}
                  </p>
                  <p className="text-[10px] font-black uppercase text-slate-300">{tx.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const BalanceDetail = ({ label, value, mono, copy, status }: any) => (
  <div className="group/item">
    <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest mb-1.5">{label}</p>
    <div className="flex items-center gap-2">
      <p className={`font-bold text-[13px] leading-tight ${mono ? 'font-mono' : ''} ${status === 'success' ? 'text-success' : 'text-slate-700 dark:text-slate-300'}`}>
        {value}
      </p>
      {copy && (
        <button className="p-1 text-slate-300 hover:text-primary transition-colors">
          <span className="material-symbols-outlined text-sm">content_copy</span>
        </button>
      )}
    </div>
  </div>
);

const QuickAction = ({ icon, label, color }: any) => (
  <button className="flex-1 min-w-[100px] h-32 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2rem] flex flex-col items-center justify-center gap-3 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
    <div className={`size-12 rounded-2xl flex items-center justify-center ${color === 'success' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}`}>
      <span className="material-symbols-outlined text-2xl font-bold">{icon}</span>
    </div>
    <span className="text-[11px] font-black uppercase tracking-widest text-slate-900 dark:text-white">{label}</span>
  </button>
);

const MetricCard = ({ label, value, trend, icon, color }: any) => (
  <div className="bg-white dark:bg-slate-900 p-7 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm group">
    <div className="flex justify-between items-start mb-6">
      <div className={`size-10 rounded-xl flex items-center justify-center ${
        color === 'success' ? 'bg-success/10 text-success' : 
        color === 'danger' ? 'bg-danger/10 text-danger' : 
        color === 'warning' ? 'bg-warning/10 text-warning' : 'bg-primary/10 text-primary'
      }`}>
        <span className="material-symbols-outlined text-xl">{icon}</span>
      </div>
      {trend && (
        <span className={`text-[10px] font-black px-2.5 py-1 rounded-full ${trend.startsWith('+') ? 'bg-success/5 text-success' : 'bg-danger/5 text-danger'}`}>
          {trend}
        </span>
      )}
    </div>
    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
    <p className="text-2xl font-black tabular-nums">{value}</p>
  </div>
);

// Added React.FC to handle 'key' prop during map operations.
const TransactionRow: React.FC<{ tx: Transaction }> = ({ tx }) => (
  <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors group cursor-pointer border-b border-slate-50 dark:border-slate-800 last:border-0">
    <td className="px-8 py-5">
      <div className="flex items-center gap-4">
        <div className={`size-11 rounded-xl flex items-center justify-center shadow-sm transition-transform group-hover:scale-105
          ${tx.amount > 0 ? 'bg-success/10 text-success' : 'bg-primary/5 text-primary'}
        `}>
          <span className="material-symbols-outlined text-xl font-bold">{tx.icon}</span>
        </div>
        <div>
          <span className="font-black text-sm text-slate-900 dark:text-slate-100 group-hover:text-primary transition-colors">{tx.merchant}</span>
          <p className="text-[10px] font-bold text-slate-400 mt-0.5">{tx.category}</p>
        </div>
      </div>
    </td>
    <td className="px-8 py-5">
      <p className="text-xs font-bold text-slate-500">{tx.date}</p>
      <p className="text-[10px] font-medium text-slate-300">{tx.time}</p>
    </td>
    <td className="px-8 py-5">
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.1em] ring-1 ring-inset
        ${tx.status === 'success' ? 'bg-success/10 text-success ring-success/20' : 'bg-warning/10 text-warning ring-warning/20'}
      `}>
        {tx.status}
      </span>
    </td>
    <td className={`px-8 py-5 text-right font-black text-[15px] tabular-nums
      ${tx.amount > 0 ? 'text-success' : 'text-slate-900 dark:text-white'}
    `}>
      {tx.amount > 0 ? '+' : ''}${Math.abs(tx.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
    </td>
  </tr>
);

export default Dashboard;
