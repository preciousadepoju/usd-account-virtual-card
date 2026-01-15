
import React, { useState } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import AIChatAssistant from './AIChatAssistant';

const navItems = [
  { path: '/', label: 'Dashboard', icon: 'dashboard' },
  { path: '/account-details', label: 'USD Account', icon: 'account_balance_wallet' },
  { path: '/cards', label: 'Virtual Cards', icon: 'credit_card' },
  { path: '/transactions', label: 'Transactions', icon: 'receipt_long' },
  { path: '/settings', label: 'Settings', icon: 'settings' },
  { path: '/components', label: 'UI System', icon: 'auto_awesome_motion' },
];

const Layout: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="flex h-screen bg-background-light dark:bg-background-dark overflow-hidden font-display">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex w-64 xl:w-72 flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark p-6 transition-all duration-300">
        <BrandLogo />
        <nav className="flex-1 mt-10 space-y-1">
          {navItems.map((item) => (
            <SidebarItem key={item.path} {...item} />
          ))}
        </nav>
        <UserProfileCard />
      </aside>

      {/* Mobile Sidebar / Drawer */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-50 lg:hidden bg-slate-900/60 backdrop-blur-sm transition-all duration-300"
          onClick={toggleSidebar}
        >
          <aside 
            className="w-[85%] max-w-[320px] h-full bg-white dark:bg-background-dark p-6 shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-10">
              <BrandLogo />
              <button onClick={toggleSidebar} className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800">
                <span className="material-symbols-outlined text-slate-500">close</span>
              </button>
            </div>
            <nav className="flex-1 space-y-1">
              {navItems.map((item) => (
                <SidebarItem key={item.path} {...item} onClick={toggleSidebar} />
              ))}
            </nav>
            <div className="mt-auto">
               <UserProfileCard />
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Header */}
        <header className="h-16 lg:h-20 flex items-center justify-between px-4 sm:px-8 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-background-dark/80 backdrop-blur-xl sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleSidebar}
              className="lg:hidden p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
            <div className="hidden sm:flex items-center gap-2 text-sm font-bold">
              <span className="text-slate-400">NeoVault</span>
              <span className="text-slate-200 dark:text-slate-700">/</span>
              <span className="text-primary dark:text-white uppercase tracking-widest text-xs">
                {navItems.find(i => i.path === location.pathname)?.label || 'Page'}
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="hidden md:relative md:block">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">search</span>
              <input 
                type="text" 
                placeholder="Find payments..."
                className="pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-xl text-sm w-48 lg:w-64 focus:ring-2 focus:ring-primary/20 transition-all font-medium"
              />
            </div>
            <button className="size-10 flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl relative group transition-colors">
              <span className="material-symbols-outlined group-hover:rotate-12 transition-transform">notifications</span>
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-danger rounded-full ring-2 ring-white dark:ring-background-dark"></span>
            </button>
            <div className="hidden sm:block h-6 w-px bg-slate-200 dark:bg-slate-800 mx-2"></div>
            <div className="flex items-center gap-2.5 pl-2 cursor-pointer group">
              <div 
                className="size-9 rounded-xl bg-cover bg-center ring-2 ring-white dark:ring-slate-700 shadow-sm group-hover:scale-105 transition-transform"
                style={{ backgroundImage: `url('https://picsum.photos/seed/kwame/100/100')` }}
              ></div>
              <div className="hidden lg:block">
                <p className="text-xs font-black text-slate-900 dark:text-white">Kwame M.</p>
                <p className="text-[10px] text-success font-black uppercase leading-none">Business</p>
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Main View */}
        <main className="flex-1 overflow-y-auto custom-scrollbar">
          <Outlet />
        </main>

        {/* Floating AI Assistant */}
        <AIChatAssistant />
      </div>
    </div>
  );
};

const BrandLogo = () => (
  <div className="flex items-center gap-3.5 px-2">
    <div className="size-11 bg-primary rounded-2xl flex items-center justify-center text-white shadow-xl shadow-primary/20 rotate-3 group hover:rotate-0 transition-transform cursor-pointer">
      <span className="material-symbols-outlined font-black text-2xl">payments</span>
    </div>
    <div>
      <h2 className="text-xl font-black tracking-tighter text-primary dark:text-white leading-none">NeoVault</h2>
      <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] mt-1">Digital USD</p>
    </div>
  </div>
);

// Explicitly use React.FC to handle the reserved 'key' prop and fix the 'isActive' scope issue by using NavLink's function children pattern.
const SidebarItem: React.FC<{ path: string, label: string, icon: string, onClick?: () => void }> = ({ path, label, icon, onClick }) => (
  <NavLink 
    to={path} 
    onClick={onClick}
    className={({ isActive }) => `
      flex items-center gap-4 px-4 py-3.5 rounded-2xl text-[13px] font-black transition-all duration-300 group
      ${isActive 
        ? 'bg-primary/5 text-primary dark:bg-primary/20 dark:text-white shadow-[0_4px_12px_rgba(43,57,90,0.05)]' 
        : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200'
      }
    `}
  >
    {({ isActive }) => (
      <>
        <span className={`material-symbols-outlined text-[22px] transition-transform group-hover:scale-110 ${isActive ? 'fill-1' : ''}`}>{icon}</span>
        {label}
      </>
    )}
  </NavLink>
);

const UserProfileCard = () => (
  <div className="p-5 bg-slate-50 dark:bg-slate-800/40 rounded-3xl border border-slate-100 dark:border-slate-800/50">
    <div className="flex items-center gap-3 mb-5">
      <div 
        className="size-11 rounded-2xl bg-cover bg-center shadow-inner"
        style={{ backgroundImage: `url('https://picsum.photos/seed/kwame/100/100')` }}
      ></div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-black truncate text-slate-900 dark:text-white">Kwame Mensah</p>
        <div className="flex items-center gap-1.5 mt-0.5">
          <div className="size-1.5 rounded-full bg-success"></div>
          <p className="text-[10px] uppercase tracking-wider font-black text-slate-400">KYC Level 3</p>
        </div>
      </div>
    </div>
    <div className="space-y-2">
      <button className="w-full bg-primary text-white text-[11px] font-black uppercase tracking-widest py-3 rounded-xl hover:opacity-90 transition-all shadow-lg shadow-primary/10">
        Support
      </button>
      <button className="w-full text-slate-400 hover:text-danger text-[11px] font-black uppercase tracking-widest py-2 transition-colors">
        Log Out
      </button>
    </div>
  </div>
);

export default Layout;
