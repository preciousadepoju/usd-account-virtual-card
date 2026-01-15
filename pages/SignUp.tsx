
import React from 'react';
import { useNavigate } from 'react-router-dom';

const SignUp: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen">
      {/* Left: Branding & Trust */}
      <div className="hidden lg:flex lg:w-[45%] bg-primary flex-col justify-between p-12 xl:p-20 text-white relative overflow-hidden">
        {/* Grid Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg height="100%" viewBox="0 0 800 800" width="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern height="40" id="grid" patternUnits="userSpaceOnUse" width="40">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"></path>
              </pattern>
            </defs>
            <rect fill="url(#grid)" height="100%" width="100%"></rect>
          </svg>
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-20">
            <div className="size-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-xl shadow-white/10">
              <span className="material-symbols-outlined font-black text-2xl">payments</span>
            </div>
            <h2 className="text-3xl font-black tracking-tight">NeoVault</h2>
          </div>

          <div className="max-w-md">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-[10px] font-black tracking-widest uppercase mb-8">
              <span className="material-symbols-outlined text-sm">verified_user</span>
              Regulated & Secure Infrastructure
            </div>
            <h1 className="text-6xl font-black leading-[1.05] mb-8 tracking-tighter">
              Global banking for Africa’s brightest.
            </h1>
            <p className="text-xl text-white/80 leading-relaxed font-medium mb-12">
              Open a premium USD account in minutes. No paperwork, no hidden fees. Join 10,000+ scaling globally.
            </p>
          </div>
        </div>

        {/* Mockup Preview */}
        <div className="relative z-10 mt-auto">
          <div className="glass-card rounded-[2rem] p-8 mb-8 shadow-2xl transform hover:-translate-y-2 transition-all duration-500">
             <div className="flex justify-between items-start mb-10">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-black tracking-[0.2em] text-white/50 mb-1">Virtual Card</span>
                  <span className="text-xl font-bold tracking-[0.2em]">**** **** **** 8824</span>
                </div>
                <span className="material-symbols-outlined text-4xl opacity-50">contactless</span>
             </div>
             <div className="flex justify-between items-end">
                <div>
                   <span className="text-[10px] uppercase font-bold text-white/40 block mb-1">Card Holder</span>
                   <span className="text-sm font-black uppercase tracking-widest">Tunde Balogun</span>
                </div>
                <div className="flex items-center gap-1 opacity-80">
                   <div className="w-8 h-8 rounded-full bg-orange-400"></div>
                   <div className="w-8 h-8 rounded-full bg-red-500 -ml-4"></div>
                </div>
             </div>
          </div>
          <div className="flex flex-wrap gap-10 opacity-40 grayscale contrast-125 pt-10 border-t border-white/10">
             <span className="text-[11px] font-black uppercase tracking-[0.2em]">Forbes</span>
             <span className="text-[11px] font-black uppercase tracking-[0.2em]">TechCrunch</span>
             <span className="text-[11px] font-black uppercase tracking-[0.2em]">Bloomberg</span>
          </div>
        </div>
      </div>

      {/* Right: Form */}
      <div className="w-full lg:w-[55%] flex flex-col items-center justify-center p-6 sm:p-12 xl:p-24 bg-background-light">
        <div className="w-full max-w-[520px]">
          {/* Mobile Only Header */}
          <div className="lg:hidden flex items-center gap-3 mb-16">
            <div className="size-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg">
              <span className="material-symbols-outlined font-black">payments</span>
            </div>
            <h2 className="text-2xl font-black text-primary tracking-tight">NeoVault</h2>
          </div>

          <div className="mb-12">
            <h2 className="text-4xl font-black text-slate-900 leading-tight mb-3">Create your account</h2>
            <p className="text-slate-500 text-lg font-medium">Secure your financial future with Africa’s most trusted USD account.</p>
          </div>

          <form className="space-y-6">
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-900 uppercase tracking-widest ml-1">First Name</label>
                  <input className="w-full px-5 py-4 rounded-2xl bg-white border border-slate-100 font-bold focus:ring-2 focus:ring-primary/20 transition-all outline-none" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-900 uppercase tracking-widest ml-1">Last Name</label>
                  <input className="w-full px-5 py-4 rounded-2xl bg-white border border-slate-100 font-bold focus:ring-2 focus:ring-primary/20 transition-all outline-none" placeholder="Doe" />
                </div>
             </div>

             <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-900 uppercase tracking-widest ml-1">Work Email</label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors">mail</span>
                  <input className="w-full pl-12 pr-5 py-4 rounded-2xl bg-white border border-slate-100 font-bold focus:ring-2 focus:ring-primary/20 transition-all outline-none" placeholder="name@company.com" />
                </div>
             </div>

             <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-900 uppercase tracking-widest ml-1">Create Password</label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors">lock</span>
                  <input className="w-full pl-12 pr-12 py-4 rounded-2xl bg-white border border-slate-100 font-bold focus:ring-2 focus:ring-primary/20 transition-all outline-none" type="password" placeholder="••••••••••••" />
                </div>
                <div className="mt-4 space-y-3">
                   <div className="flex gap-2 h-1.5 w-full">
                      <div className="flex-1 rounded-full bg-success shadow-sm"></div>
                      <div className="flex-1 rounded-full bg-success shadow-sm"></div>
                      <div className="flex-1 rounded-full bg-slate-100"></div>
                      <div className="flex-1 rounded-full bg-slate-100"></div>
                   </div>
                   <p className="text-[10px] font-bold text-slate-400 flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[14px] text-success">check_circle</span>
                      Strong password. Include a special symbol for extra security.
                   </p>
                </div>
             </div>

             <div className="flex items-start gap-4 py-3">
                <input type="checkbox" className="mt-1 size-5 rounded-lg border-slate-200 text-primary focus:ring-primary cursor-pointer" />
                <label className="text-sm text-slate-500 font-medium leading-relaxed">
                   I agree to the <a href="#" className="font-bold text-primary underline underline-offset-4 decoration-2">Terms of Service</a> and <a href="#" className="font-bold text-primary underline underline-offset-4 decoration-2">Privacy Policy</a>.
                </label>
             </div>

             <button className="w-full bg-primary text-white font-black py-4 rounded-2xl shadow-xl shadow-primary/20 hover:shadow-2xl hover:scale-[1.01] transition-all active:scale-95 flex items-center justify-center gap-3">
                Create Account
                <span className="material-symbols-outlined text-xl">arrow_forward</span>
             </button>

             <div className="pt-8 text-center">
                <p className="text-sm font-bold text-slate-400">
                  Already have an account? 
                  <button onClick={() => navigate('/login')} className="ml-2 text-primary hover:underline">Log in</button>
                </p>
             </div>
          </form>

          <div className="mt-16 p-6 rounded-3xl bg-slate-50 border border-slate-100 flex items-center gap-5">
             <div className="size-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">support_agent</span>
             </div>
             <div>
                <p className="text-xs font-black text-slate-900 uppercase tracking-widest mb-1">Need help?</p>
                <p className="text-[11px] font-bold text-slate-400">Our support team is available 24/7 for you.</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
