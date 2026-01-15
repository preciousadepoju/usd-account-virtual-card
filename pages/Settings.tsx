
import React from 'react';

const Settings: React.FC = () => {
  return (
    <div className="p-4 sm:p-8 max-w-5xl mx-auto space-y-12">
      <header className="flex flex-col sm:flex-row justify-between items-end gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight mb-2">Account Settings</h1>
          <p className="text-slate-500 font-medium">Manage your profile, security protocols, and preferences.</p>
        </div>
        <button className="flex items-center gap-2 px-6 h-12 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm font-bold shadow-sm hover:bg-slate-50 transition-all">
          <span className="material-symbols-outlined text-sm">history</span>
          Audit Log
        </button>
      </header>

      <div className="border-b border-slate-200 dark:border-slate-800 flex gap-8">
        <button className="pb-4 text-sm font-black border-b-2 border-primary text-primary">Profile & KYC</button>
        <button className="pb-4 text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors">Security</button>
        <button className="pb-4 text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors">Team</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="col-span-1">
          <h3 className="text-xl font-black mb-2">Personal Details</h3>
          <p className="text-sm text-slate-500 leading-relaxed">Update your public profile. Some verified fields are locked for security.</p>
        </div>
        <div className="col-span-2">
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8 shadow-sm space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <FormField label="Full Name" value="Kwame Mensah" />
              <FormField label="Business Type" value="Individual Freelancer" isSelect />
            </div>
            <div className="relative">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Email Address</label>
              <div className="relative">
                <input 
                  disabled 
                  value="kwame.mensah@freelance.io"
                  className="w-full px-5 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none text-slate-400 font-bold cursor-not-allowed"
                />
                <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-slate-300">lock</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-2">To change your email, please contact priority support.</p>
            </div>
            <div className="flex justify-end pt-4">
              <button className="bg-primary text-white px-8 h-12 rounded-2xl font-bold hover:shadow-lg transition-all active:scale-95">Save Changes</button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="col-span-1">
          <h3 className="text-xl font-black mb-2">Account Security</h3>
          <p className="text-sm text-slate-500 leading-relaxed">Add extra layers of protection to your funds and identity.</p>
        </div>
        <div className="col-span-2">
           <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl shadow-sm overflow-hidden">
             <SecurityToggle title="Two-Factor Authentication (2FA)" desc="Requires a unique code from your mobile device for all major actions." enabled />
             <SecurityToggle title="Login Alerts" desc="Receive real-time notifications when your account is accessed from a new device." />
             <SecurityToggle title="SMS Verification" desc="Standard security layer for quick verification on the go." enabled />
           </div>
        </div>
      </div>
    </div>
  );
};

const FormField = ({ label, value, isSelect }: { label: string, value: string, isSelect?: boolean }) => (
  <div>
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">{label}</label>
    {isSelect ? (
      <select className="w-full px-5 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none font-bold">
        <option>{value}</option>
      </select>
    ) : (
      <input className="w-full px-5 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none font-bold" defaultValue={value} />
    )}
  </div>
);

const SecurityToggle = ({ title, desc, enabled }: { title: string, desc: string, enabled?: boolean }) => (
  <div className="flex items-center justify-between p-8 border-b border-slate-50 dark:border-slate-800 last:border-0 hover:bg-slate-50/50 transition-colors">
    <div className="flex gap-5">
      <div className={`size-12 rounded-2xl flex items-center justify-center shrink-0 ${enabled ? 'bg-primary/10 text-primary' : 'bg-slate-100 text-slate-400'}`}>
        <span className="material-symbols-outlined">{enabled ? 'key' : 'notifications_off'}</span>
      </div>
      <div>
        <p className="text-base font-bold">{title}</p>
        <p className="text-sm text-slate-500 font-medium leading-relaxed max-w-sm">{desc}</p>
      </div>
    </div>
    <button className={`w-12 h-7 rounded-full transition-all relative shrink-0 ${enabled ? 'bg-primary' : 'bg-slate-200'}`}>
      <div className={`absolute top-1 bg-white size-5 rounded-full shadow-sm transition-all ${enabled ? 'right-1' : 'left-1'}`}></div>
    </button>
  </div>
);

export default Settings;
