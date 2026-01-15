
import React from 'react';

const VirtualCards: React.FC = () => {
  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tight mb-2">Virtual Cards</h1>
          <p className="text-slate-500 font-medium">Manage your instant USD cards for global subscriptions and vendor payments.</p>
        </div>
        <button className="bg-primary text-white px-8 py-3.5 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg hover:opacity-90 active:scale-95 transition-all">
          <span className="material-symbols-outlined">add</span>
          Issue New Card
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Card Preview */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="card-mesh rounded-[2rem] p-8 aspect-[1.586/1] flex flex-col justify-between text-white shadow-2xl relative overflow-hidden group">
            <div className="flex justify-between items-start z-10">
              <div className="w-14 h-11 bg-gradient-to-br from-yellow-200 to-yellow-500 rounded-lg opacity-90 shadow-lg"></div>
              <div className="flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
                <span className="text-[10px] font-black uppercase tracking-widest">USD Virtual</span>
              </div>
            </div>

            <div className="z-10">
              <div className="flex gap-4 text-2xl sm:text-3xl font-bold tracking-[0.25em] font-mono mb-4 drop-shadow-md">
                <span>****</span> <span>****</span> <span>****</span> <span>4242</span>
              </div>
              <div className="flex gap-10">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-bold opacity-60 tracking-wider mb-1">Expiry</span>
                  <span className="text-base font-bold">12/28</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-bold opacity-60 tracking-wider mb-1">CVV</span>
                  <span className="text-base font-bold">***</span>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-end z-10">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase font-bold opacity-60 tracking-wider mb-1">Card Holder</span>
                <span className="text-lg font-black tracking-wide uppercase">Olatunji Benjamin</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-10 h-10 rounded-full bg-danger/80 backdrop-blur-sm"></div>
                <div className="w-10 h-10 rounded-full bg-warning/80 backdrop-blur-sm -ml-5"></div>
              </div>
            </div>

            {/* Decorative blurs */}
            <div className="absolute -right-24 -top-24 w-80 h-80 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-700"></div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-4 flex justify-between items-center shadow-sm">
            <CardAction icon="ac_unit" label="Freeze" />
            <div className="h-10 w-px bg-slate-100 dark:bg-slate-800"></div>
            <CardAction icon="visibility" label="Details" color="primary" />
            <div className="h-10 w-px bg-slate-100 dark:bg-slate-800"></div>
            <CardAction icon="delete_forever" label="Terminate" color="danger" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <StatCard label="Total Spent" value="$1,240.50" percentage={25} />
            <StatCard label="Monthly Limit" value="$5,000.00" percentage={80} color="success" />
          </div>
        </div>

        {/* Right: Card Transactions */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8 shadow-sm">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6">Billing Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Billing Address</p>
                <p className="text-sm font-bold leading-relaxed text-slate-700 dark:text-slate-300">
                  1600 Amphitheatre Parkway<br/>Mountain View, CA 94043, US
                </p>
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Linked Wallet</p>
                <div className="flex items-center gap-3">
                  <div className="size-8 bg-primary/10 rounded-xl flex items-center justify-center">
                    <span className="material-symbols-outlined text-sm text-primary">account_balance_wallet</span>
                  </div>
                  <p className="text-sm font-bold">Main USD Wallet (**** 8831)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl shadow-sm overflow-hidden flex-1">
             <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <h3 className="font-bold">Recent Card Transactions</h3>
                <button className="p-2 text-slate-400 hover:text-primary"><span className="material-symbols-outlined">filter_list</span></button>
             </div>
             <div className="p-0">
               <CardTxItem merchant="Netflix Inc." date="Oct 24" amount="-15.99" status="success" />
               <CardTxItem merchant="Adobe Systems" date="Oct 22" amount="-52.99" status="success" />
               <CardTxItem merchant="ChatGPT Plus" date="Oct 20" amount="-20.00" status="pending" />
               <CardTxItem merchant="Hetzner Online" date="Oct 18" amount="-124.00" status="success" />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CardAction = ({ icon, label, color }: { icon: string, label: string, color?: string }) => (
  <button className="flex flex-col items-center gap-2 group px-6 py-2">
    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all shadow-sm
      ${color === 'danger' ? 'bg-danger/10 text-danger group-hover:bg-danger group-hover:text-white' : 
        color === 'primary' ? 'bg-primary/5 text-primary group-hover:bg-primary group-hover:text-white' :
        'bg-slate-100 dark:bg-slate-800 text-slate-500 group-hover:bg-warning/20 group-hover:text-warning'}
    `}>
      <span className="material-symbols-outlined">{icon}</span>
    </div>
    <span className={`text-[10px] font-black uppercase tracking-tighter transition-colors
      ${color === 'danger' ? 'text-danger' : 'text-slate-500'}
    `}>
      {label}
    </span>
  </button>
);

const StatCard = ({ label, value, percentage, color }: { label: string, value: string, percentage: number, color?: string }) => (
  <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
    <p className="text-xs font-bold text-slate-400 mb-2">{label}</p>
    <p className="text-2xl font-black">{value}</p>
    <div className="mt-4 w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
      <div className={`h-full rounded-full ${color === 'success' ? 'bg-success' : 'bg-primary'}`} style={{ width: `${percentage}%` }}></div>
    </div>
  </div>
);

const CardTxItem = ({ merchant, date, amount, status }: { merchant: string, date: string, amount: string, status: string }) => (
  <div className="flex items-center justify-between p-6 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors border-b border-slate-50 dark:border-slate-800 last:border-0">
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center text-slate-500">
        <span className="material-symbols-outlined">shopping_bag</span>
      </div>
      <div>
        <p className="text-sm font-bold">{merchant}</p>
        <p className="text-[11px] font-medium text-slate-400">{date}</p>
      </div>
    </div>
    <div className="text-right">
      <p className="text-sm font-black">{amount}</p>
      <span className={`text-[9px] font-black uppercase tracking-widest ${status === 'success' ? 'text-success' : 'text-warning'}`}>
        {status}
      </span>
    </div>
  </div>
);

export default VirtualCards;
