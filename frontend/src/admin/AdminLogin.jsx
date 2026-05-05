import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Eye, EyeOff, Mail, ArrowRight, Zap, Info } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';
import API from '../utils/api';
import toast from 'react-hot-toast';
import { useLanguage } from '../context/LanguageContext';

const AdminLogin = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [email, setEmail] = React.useState('admin@oxidur.com');
  const [password, setPassword] = React.useState('admin123');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data } = await API.post('/auth/login', {
        email,
        password
      });

      if (data.role !== 'admin') {
        toast.error(t('access_denied_msg'));
        setLoading(false);
        return;
      }

      localStorage.setItem('admin_auth', 'true');
      localStorage.setItem('admin_token', data.token);
      localStorage.setItem('admin_name', data.name);
      
      toast.success(t('admin_authenticated_msg'));
      navigate('/admin/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || t('login_failed_msg'));
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="h-[100svh] md:min-h-screen flex items-center justify-center bg-[#1A1A1A] p-3 sm:p-4 md:p-6 font-sans relative overflow-hidden">
      {/* Background Visual Effects */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4 pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm relative z-10"
      >
        <div className="bg-white/5 backdrop-blur-2xl p-4 sm:p-6 md:p-8 rounded-[28px] sm:rounded-[34px] md:rounded-[40px] border border-white/10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
          
          {/* Header */}
          <div className="text-center mb-6 sm:mb-8 flex flex-col items-center">
            <Logo 
              textColor="text-white" 
              subtext={t('control_panel_subtitle')} 
              className="w-14 h-14 justify-center mx-auto" 
            />
          </div>

          {loading ? (
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               className="py-8 flex flex-col items-center gap-4"
             >
                <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin shadow-xl shadow-primary/20" />
                <span className="text-primary font-black text-xs uppercase tracking-widest animate-pulse">{t('authenticating_status')}</span>
             </motion.div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4 sm:space-y-5">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-white/40 uppercase tracking-widest ml-1">{t('access_email_label')}</label>
                <div className="relative group">
                  <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-primary transition-colors" size={18} />
                  <input 
                    type="email" 
                    name="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 sm:py-4 pl-14 pr-6 text-white text-sm font-bold placeholder:text-white/20 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all"
                    placeholder={t('email_placeholder') || "Your admin email"}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-white/40 uppercase tracking-widest ml-1">{t('password_label')}</label>
                <div className="relative group">
                  <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-primary transition-colors" size={18} />
                  <input 
                    type={showPassword ? "text" : "password"} 
                    name="password"
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 sm:py-4 pl-14 pr-14 text-white text-sm font-bold placeholder:text-white/20 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all"
                    placeholder={t('password_placeholder') || "Your password"}
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-white/20 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <label className="flex items-center gap-3 cursor-pointer group">
                   <div className="w-5 h-5 bg-white/5 border border-white/10 rounded group-hover:border-primary transition-colors flex items-center justify-center">
                      <div className="w-2 h-2 bg-primary rounded-sm opacity-0 group-hover:opacity-100" />
                   </div>
                   <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">{t('remember_me_label')}</span>
                </label>
                <button type="button" className="text-[9px] font-black text-primary uppercase tracking-widest hover:underline">{t('forgot_password_btn')}</button>
              </div>

              <button 
                type="submit"
                className="w-full btn-primary py-4 rounded-2xl text-sm font-black uppercase tracking-[0.2em] shadow-xl shadow-primary/20 flex items-center justify-center gap-4 group mt-5 sm:mt-6 active:scale-95 transition-transform"
              >
                {t('sign_in_btn')}
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="pt-5 sm:pt-6 text-center space-y-3">
                <div className="flex flex-col items-center gap-2">
                  <span className="text-[9px] font-black text-primary/60 uppercase tracking-[0.3em]">{t('auth_access_only')}</span>
                  <div className="w-8 h-[1px] bg-white/10" />
                </div>
                
                <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">
                  {t('are_you_customer')} <Link to="/user/login" className="text-primary hover:underline ml-1 font-black">{t('customer_portal_link')}</Link>
                </p>
              </div>
            </form>
          )}

          {/* Footer Info */}
          <div className="mt-5 sm:mt-6 pt-5 sm:pt-6 border-t border-white/5 flex flex-col items-center gap-3 sm:gap-4">
            <div className="flex items-center gap-3 bg-primary/5 px-4 py-2 rounded-full border border-primary/10">
               <Zap size={14} className="text-primary" />
               <span className="text-[9px] font-black text-white/40 uppercase tracking-widest">{t('encrypted_system_label')} v4.0</span>
            </div>
            
            <Link to="/" className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] hover:text-white transition-colors">
              {t('back_to_store_btn')}
            </Link>
          </div>
        </div>

        {/* Support floating help */}
        <div className="mt-4 hidden sm:flex justify-center">
           <div className="flex items-center gap-2 p-4 bg-white/5 rounded-2xl border border-white/5 opacity-40">
              <Info size={14} className="text-white" />
              <span className="text-[10px] font-bold text-white uppercase tracking-widest">{t('tech_support_label')}: tech@oxidur.com</span>
           </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
