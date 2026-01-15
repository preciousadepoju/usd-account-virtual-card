
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Login: React.FC<{ onLogin: () => void }> = ({ onLogin }) => {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background-light flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="fixed top-0 right-0 -z-10 opacity-10">
        <svg fill="none" height="600" viewBox="0 0 600 600" width="600" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 600L600 0H400L0 400V600Z" fill="url(#grad1)"></path>
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="grad1" x1="0" x2="600" y1="600" y2="0">
              <stop stopColor="#2b395a"></stop>
              <stop offset="1" stopColor="#2b395a" stopOpacity="0"></stop>
            </linearGradient>
          </defs>
        </svg>
      </div>

      <header className="absolute top-0 left-0 right-0 flex items-center justify-between px-6 py-6 lg:px-12">
        <div className="flex items-center gap-3">
          <div className="size-10 bg-primary rounded-xl flex items-center justify-center text-white">
            <span className="material-symbols-outlined font-bold">payments</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-primary">NeoVault</h2>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <span className="text-sm text-slate-500 font-medium">Don't have an account?</span>
          <button onClick={() => navigate('/signup')} className="text-sm font-bold text-primary hover:underline underline-offset-4 decoration-2">Get Started</button>
        </div>
      </header>

      <main className="w-full max-w-[460px] relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-12 border border-slate-100">
          <div className="mb-10 text-center">
            <h1 className="text-4xl font-black text-slate-900 leading-tight mb-3">Welcome Back</h1>
            <p className="text-slate-500 font-medium">Securely access your global USD account.</p>
          </div>
          
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-900 uppercase tracking-widest ml-1">Email Address</label>
              <input 
                type="email" 
                placeholder="name@company.com" 
                className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none text-slate-900 font-bold focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-slate-300"
                required
              />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-xs font-black text-slate-900 uppercase tracking-widest">Password</label>
                <button type="button" className="text-xs font-bold text-primary hover:underline">Forgot?</button>
              </div>
              <div className="relative">
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none text-slate-900 font-bold focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-slate-300"
                  required
                />
                <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <span className="material-symbols-outlined text-lg">visibility</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3 py-1">
              <input type="checkbox" id="remember" className="rounded-md border-slate-200 text-primary focus:ring-primary cursor-pointer" />
              <label htmlFor="remember" className="text-sm text-slate-500 font-medium cursor-pointer select-none">Stay signed in for 30 days</label>
            </div>

            <button type="submit" className="w-full bg-primary text-white font-black py-4 rounded-2xl shadow-xl shadow-primary/20 hover:shadow-2xl hover:opacity-95 transition-all active:scale-[0.98]">
              Sign in to Account
            </button>
          </form>

          <div className="relative my-10">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-slate-100"></span>
            </div>
            <div className="relative flex justify-center text-xs uppercase font-black tracking-widest text-slate-300 bg-white px-4">
              Security Verified
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 py-3 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            <span className="material-symbols-outlined text-emerald-500 text-lg">verified_user</span>
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Bank-grade 256-bit Encryption</span>
          </div>
        </div>

        <div className="mt-10 text-center space-y-6">
          <p className="text-sm text-slate-500 font-medium">
            New to NeoVault? <button onClick={() => navigate('/signup')} className="font-bold text-primary hover:underline ml-1">Create an account</button>
          </p>
          <div className="flex justify-center gap-8 pt-4">
            <a href="#" className="text-xs font-bold text-slate-400 hover:text-slate-600">Privacy Policy</a>
            <a href="#" className="text-xs font-bold text-slate-400 hover:text-slate-600">Terms of Service</a>
            <a href="#" className="text-xs font-bold text-slate-400 hover:text-slate-600">Help Center</a>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Login;
