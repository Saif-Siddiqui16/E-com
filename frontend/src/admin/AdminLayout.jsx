 import React, { useState, useRef, useEffect } from 'react';
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, Package, ShoppingCart, Users, Settings as SettingsIcon,
  LogOut, Bell, ExternalLink, Menu, X, User, ChevronRight, Shield, Zap, Globe, Check
} from 'lucide-react';
import Logo from '../components/Logo';
import { useLanguage } from '../context/LanguageContext';

const NOTIFICATIONS = [
  { id: 1, text: 'orders_notif_new', time: '2 mins' },
  { id: 2, text: 'stock_notif_low', time: '15 mins' },
  { id: 3, text: 'customer_notif_reg', time: '1h' }
];

// Note: Values like 'orders_notif_new' will be keys in dictionary. 
// I will update the dictionary with these next if not present.

const SidebarItem = ({ item, onClick }) => (
  <NavLink
    to={item.path}
    onClick={onClick}
    className={({ isActive }) =>
      `flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-[11px] font-black uppercase tracking-widest border ${
        isActive
          ? 'bg-primary border-primary/20 text-white shadow-lg shadow-primary/20'
          : 'text-slate-400 border-transparent hover:bg-white/5 hover:text-white'
      }`
    }
  >
    <item.icon size={16} /> <span>{item.label}</span>
  </NavLink>
);

const AdminLayout = () => {
  const { t, language, toggleLanguage } = useLanguage();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const isSpanish = language === 'ES';
  const navItems = [
    { path: '/admin/dashboard', label: isSpanish ? 'Panel' : (t('dashboard') || 'Dashboard'), icon: LayoutDashboard },
    { path: '/admin/products',  label: isSpanish ? 'Productos' : (t('products') || 'Products'), icon: Package },
    { path: '/admin/offers',    label: isSpanish ? 'Ofertas' : (t('offers') || 'Offers'), icon: Bell },
    { path: '/admin/config',    label: isSpanish ? 'Configuracion' : (t('config') || 'Config'), icon: Zap },
    { path: '/admin/orders',    label: isSpanish ? 'Pedidos' : (t('orders') || 'Orders'), icon: ShoppingCart },
    { path: '/admin/customers', label: isSpanish ? 'Clientes' : (t('customers') || 'Customers'), icon: Users },
    { path: '/admin/settings',  label: isSpanish ? 'Ajustes' : (t('settings') || 'Settings'), icon: SettingsIcon },
  ];
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();
  const notifRef = useRef(null);
  const profileRef = useRef(null);
  const langRef = useRef(null);
  const languages = [
    { code: 'EN', label: 'English' },
    { code: 'ES', label: 'Espanol' },
  ];

  // Lock body scroll when mobile sidebar is open
  useEffect(() => {
    document.body.style.overflow = mobileSidebarOpen ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [mobileSidebarOpen]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
      if (langRef.current && !langRef.current.contains(e.target)) setLangOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('admin_auth');
    navigate('/admin/login');
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans text-slate-900">

      {/* ─── DESKTOP SIDEBAR ─── */}
      <aside className="hidden lg:flex flex-col w-64 bg-[#111] text-white h-full border-r border-white/5 flex-shrink-0">
        <div className="p-6 border-b border-white/5">
          <Logo
            textColor="text-white"
            subtext={t('admin_control_panel')}
            subtextClassName="whitespace-normal tracking-[0.18em] leading-tight max-w-[145px]"
          />
        </div>
        <nav className="p-4 space-y-1.5 flex-1 overflow-y-auto">
          {navItems.map(item => (
            <SidebarItem key={item.path} item={item} />
          ))}
        </nav>
        <div className="p-4 border-t border-white/5 space-y-2">
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all active:scale-95"
          >
            <ExternalLink size={14} /> {t('view_shop')}
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest bg-red-500/10 hover:bg-red-500/20 text-red-500 transition-all active:scale-95"
          >
            <LogOut size={14} /> {t('logout_btn')}
          </button>
        </div>
      </aside>

      {/* ─── MAIN CONTENT ─── */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">

        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-100 px-4 md:px-6 flex items-center justify-between sticky top-0 z-40 shadow-sm">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2.5 bg-slate-50 rounded-xl text-slate-500 hover:bg-slate-100 active:scale-90 transition-all"
            >
              <Menu size={20} />
            </button>
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-300">
              <span>OXIDUR®</span> <ChevronRight size={10} /> <span className="text-slate-900 font-black">{t('platform_label')}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative hidden sm:block" ref={langRef}>
              <button
                onClick={() => { setLangOpen(!langOpen); setNotifOpen(false); setProfileOpen(false); }}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl border transition-all ${langOpen ? 'bg-primary/10 border-primary/20 text-primary' : 'text-slate-500 bg-slate-50 border-transparent hover:bg-slate-100'}`}
              >
                <Globe size={16} />
                <span className="text-[10px] font-black uppercase tracking-widest">{language}</span>
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute right-0 mt-2 w-36 bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden z-50"
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => { toggleLanguage(lang.code); setLangOpen(false); }}
                        className={`w-full flex items-center justify-between px-3 py-2.5 text-[10px] font-black uppercase tracking-widest transition-colors ${language === lang.code ? 'bg-primary/5 text-primary' : 'text-slate-500 hover:bg-slate-50'}`}
                      >
                        <span>{lang.label}</span>
                        {language === lang.code && <Check size={12} />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Notifications */}
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}
                className={`p-2.5 rounded-xl transition-all relative border ${notifOpen ? 'bg-primary/10 border-primary/20 text-primary' : 'text-slate-400 hover:bg-slate-50 border-transparent'}`}
              >
                <Bell size={20} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
              </button>
              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-3 w-72 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-50"
                  >
                    <div className="px-4 py-3 border-b border-slate-50 flex justify-between items-center bg-slate-50">
                      <span className="text-[10px] font-black uppercase text-slate-900 tracking-widest">{t('notifications_header')}</span>
                      <span className="text-[9px] font-black bg-red-100 text-red-600 px-2 py-0.5 rounded-full">{t('new_label') || 'NEW'}</span>
                    </div>
                    <div className="max-h-64 overflow-y-auto divide-y divide-slate-50">
                      {NOTIFICATIONS.map(n => (
                        <div key={n.id} className="p-4 hover:bg-slate-50 cursor-pointer">
                          <p className="text-[11px] font-bold text-slate-800 leading-snug">{t(n.text)}</p>
                          <p className="text-[9px] font-medium text-slate-400 mt-1 uppercase">{n.time} {t('ago_label')}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Profile Dropdown */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}
                className={`flex items-center gap-3 p-1.5 pr-3 rounded-2xl border transition-all ${profileOpen ? 'bg-primary/10 border-primary/20' : 'bg-slate-50 border-transparent'}`}
              >
                <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center font-black text-white text-[10px]">SA</div>
                <div className="hidden sm:block text-left">
                  <p className="text-[10px] font-black uppercase text-slate-900 leading-none">{t('super_admin_role')}</p>
                  <p className="text-[8px] font-bold text-slate-400 uppercase mt-0.5">{t('root_user_label')}</p>
                </div>
              </button>
              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-3 w-48 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden p-2 space-y-1 z-50"
                  >
                    <Link to="/admin/settings" onClick={() => setProfileOpen(false)} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50 text-[11px] font-black text-slate-600 uppercase tracking-widest text-left">
                       <User size={14} /> {t('profile')}
                    </Link>
                    <Link to="/admin/settings" onClick={() => setProfileOpen(false)} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50 text-[11px] font-black text-slate-600 uppercase tracking-widest text-left">
                       <Shield size={14} /> {t('security')}
                    </Link>
                    <div className="border-t border-slate-100 my-1" />
                    <button onClick={handleLogout} className="flex items-center gap-3 p-2.5 rounded-lg w-full bg-red-50 text-red-600 text-[11px] font-bold uppercase tracking-widest hover:bg-red-100 transition-colors">
                       <LogOut size={14} /> {t('logout_btn')}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </div>
      </main>

      {/* ─── MOBILE SIDEBAR ─── */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <div className="fixed inset-0 z-[300] lg:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setMobileSidebarOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />

            {/* Sidebar Panel */}
            <motion.aside
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute top-0 left-0 w-[300px] h-full bg-[#111] text-white flex flex-col shadow-2xl"
            >
              {/* Header */}
              <div className="p-6 border-b border-white/5 flex items-center justify-between flex-shrink-0">
                <Logo
                  textColor="text-white"
                  iconColor="text-primary"
                  subtext={t('admin_control_panel')}
                  subtextClassName="whitespace-normal tracking-[0.18em] leading-tight max-w-[145px]"
                />
                <button
                  onClick={() => setMobileSidebarOpen(false)}
                  className="p-2.5 bg-white/10 text-white rounded-xl hover:bg-white/20 active:scale-90 transition-all"
                >
                  <X size={22} />
                </button>
              </div>

              {/* Nav Links */}
              <nav className="flex-1 overflow-y-auto p-4 space-y-2">
                {navItems.map(item => (
                  <SidebarItem
                    key={item.path}
                    item={item}
                    onClick={() => setMobileSidebarOpen(false)}
                  />
                ))}
              </nav>

              {/* Bottom Buttons — View Store + Logout */}
              <div className="p-4 border-t border-white/5 space-y-2 flex-shrink-0">
                <Link
                  to="/"
                  onClick={() => setMobileSidebarOpen(false)}
                  className="flex items-center gap-3 px-4 py-3.5 rounded-xl text-[11px] font-black uppercase tracking-widest bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all active:scale-95 w-full text-left"
                >
                  <ExternalLink size={16} /> {t('view_shop')}
                </Link>
                <button
                  onClick={() => { setMobileSidebarOpen(false); handleLogout(); }}
                  className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-[11px] font-black uppercase tracking-widest bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-all active:scale-95 text-left"
                >
                  <LogOut size={16} /> {t('logout_btn')}
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default AdminLayout;
