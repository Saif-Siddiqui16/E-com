import React, { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, ChevronRight, Lock, Star, User, Globe, Check } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';
import { safeGetLocalStorage } from '../utils/storage';
import { useLanguage } from '../context/LanguageContext';
import toast from 'react-hot-toast';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();
  const { cartCount, setIsCartOpen } = useCart();
  const location = useLocation();

  const languages = [
    { code: 'EN', name: 'English', flag: '🇺🇸' },
    { code: 'ES', name: 'Español', flag: '🇦🇷' }
  ];

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMenuOpen]);

  const navLinks = [
    { name: t('home'), path: '/' },
    { name: t('shop'), path: '/shop' },
    { name: t('offers'), path: '/#offers' },
    { name: t('instructions'), path: '/#how-to-use' },
    { name: t('blog'), path: '/blog' },
  ];

  const handleScroll = (e, path) => {
    setIsMenuOpen(false);
    
    if (path === '/') {
      if (location.pathname === '/') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else if (path.startsWith('/#')) {
      const id = path.replace('/#', '');
      const element = document.getElementById(id);

      if (location.pathname === '/') {
        e.preventDefault();
        element?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const adminAuth = safeGetLocalStorage('admin_auth') === 'true';
  const userAuth = safeGetLocalStorage('user_auth') === 'true';

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-[100] glass py-3 border-b border-white/20 font-sans shadow-lg shadow-black/5">
        <div className="container-custom px-4 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="group flex items-center transition-transform hover:scale-[1.02] active:scale-95">
              <Logo className="" />
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={(e) => handleScroll(e, link.path)}
                  className="relative text-[10px] font-black uppercase tracking-[0.2em] transition-all text-dark/50 hover:text-primary group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2 sm:gap-4 font-sans">
              
              {/* Language Switcher - Desktop */}
              <div className="relative hidden sm:block">
                <button 
                  onClick={() => setIsLangOpen(!isLangOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gray-50 border border-gray-100 text-dark/60 hover:text-primary transition-all active:scale-95"
                >
                  <Globe size={16} />
                  <span className="text-[10px] font-black uppercase tracking-widest">{language}</span>
                </button>

                <AnimatePresence>
                  {isLangOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-36 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden"
                    >
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => {
                            toggleLanguage(lang.code);
                            setIsLangOpen(false);
                            toast.success(lang.code === 'EN' ? t('lang_changed_en_toast') : t('lang_changed_es_toast'));
                          }}
                          className={`w-full flex items-center justify-between px-4 py-3 text-[10px] font-black uppercase tracking-widest transition-colors ${
                            language === lang.code ? 'bg-primary/5 text-primary' : 'text-dark/40 hover:bg-gray-50 hover:text-dark'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span>{lang.flag}</span>
                            <span>{lang.name}</span>
                          </div>
                          {language === lang.code && <Check size={12} />}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link to="/admin/login" className="flex flex-col items-center p-1 sm:p-2 text-dark/30 hover:text-primary transition-all group shrink-0" title={t('admin')}>
                <Lock size={15} md:size={18} className="group-hover:scale-110 transition-transform" />
                <span className="text-[7px] font-black uppercase tracking-widest mt-1 hidden lg:block opacity-0 group-hover:opacity-100 transition-opacity">{t('admin')}</span>
              </Link>
              
              <Link to="/user/login" className="flex flex-col items-center p-1 sm:p-2 text-dark hover:text-primary transition-all group shrink-0" title={t('user')}>
                <User size={15} md:size={18} className="group-hover:scale-110 transition-transform" />
                <span className="text-[7px] font-black uppercase tracking-widest mt-1 hidden lg:block opacity-0 group-hover:opacity-100 transition-opacity">{t('user')}</span>
              </Link>

              <div className="w-px h-6 bg-gray-100 mx-1 hidden sm:block" />

              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2.5 rounded-xl transition-all bg-primary text-white shadow-lg shadow-primary/20 active:scale-90"
              >
                <ShoppingCart size={18} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[8px] min-w-[17px] h-[17px] rounded-full flex items-center justify-center font-black border-2 border-white">
                    {cartCount}
                  </span>
                )}
              </button>

              <button 
                onClick={() => setIsMenuOpen(true)} 
                className="md:hidden p-2.5 rounded-xl bg-gray-100 text-dark active:scale-90 transition-transform"
              >
                <Menu size={20} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Full Screen Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[600] flex justify-end md:hidden"
          >
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-md" 
            />

            {/* Menu Container */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full max-w-[320px] h-full bg-[#121212] flex flex-col shadow-2xl overflow-hidden"
            >
              {/* Header */}
              <div className="p-6 flex justify-between items-center bg-white/5 border-b border-white/5">
                <Logo textColor="text-white" subtext={t('menu_title')} />
                <button 
                  onClick={() => setIsMenuOpen(false)} 
                  className="p-3 bg-white/10 text-white rounded-2xl hover:bg-white/20 active:scale-90 transition-all shadow-inner"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Links */}
              <div className="flex-1 overflow-y-auto px-6 py-8 space-y-4">
                 <div className="flex items-center gap-3 mb-6 bg-white/5 p-2 rounded-2xl border border-white/5">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          toggleLanguage(lang.code);
                          toast.success(lang.code === 'EN' ? t('lang_changed_en_toast') : t('lang_changed_es_toast'));
                        }}
                        className={`flex-1 flex items-center justify-center gap-3 py-4 rounded-xl transition-all font-black text-[10px] uppercase tracking-widest ${
                          language === lang.code 
                          ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                          : 'bg-white/5 text-white/40 border border-white/5'
                        }`}
                      >
                        <span>{lang.flag}</span>
                        <span>{lang.code}</span>
                      </button>
                    ))}
                 </div>

                 <div className="mb-6 bg-primary/10 p-4 rounded-2xl border border-primary/20 flex items-center gap-3">
                    <Star size={16} className="text-primary" />
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">{t('premium_protection_sub')}</span>
                 </div>

                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                  >
                    <Link
                      to={link.path}
                      onClick={(e) => handleScroll(e, link.path)}
                      className="group flex items-center justify-between p-5 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-primary transition-all active:scale-[0.98]"
                    >
                      <span className="text-lg font-black text-white uppercase tracking-tight">{link.name}</span>
                      <ChevronRight size={18} className="text-white/20 group-hover:translate-x-1 group-hover:text-white transition-all" />
                    </Link>
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="pt-4"
                >
                  <Link 
                    to="/user/login" 
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-4 p-5 bg-white/5 rounded-2xl border border-white/10 text-white font-black text-xs uppercase tracking-widest hover:text-primary transition-all mb-3"
                  >
                    <User size={16} /> <span>{t('user')}</span>
                  </Link>
                  <Link 
                    to="/admin/login" 
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-4 p-5 bg-white/5 rounded-2xl border border-white/10 text-white/60 font-black text-xs uppercase tracking-widest hover:text-white transition-all"
                  >
                    <Lock size={16} /> <span>{t('admin')}</span>
                  </Link>
                </motion.div>
              </div>

              {/* Footer Button (Always Visible) */}
              <div className="p-6 bg-black/50 border-t border-white/5">
                <button 
                  onClick={() => { setIsCartOpen(true); setIsMenuOpen(false); }}
                  className="w-full bg-primary text-white py-5 rounded-2xl flex items-center justify-center gap-4 font-black uppercase text-sm shadow-[0_20px_40px_rgba(224,123,42,0.3)] active:scale-95 transition-transform group"
                >
                  <ShoppingCart size={22} className="group-hover:scale-110 transition-transform" /> 
                  {t('cart')} ({cartCount})
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
