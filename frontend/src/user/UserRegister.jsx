import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Lock, ArrowRight, Zap, Info, ShoppingBag, Phone } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';
import API from '../utils/api';
import toast from 'react-hot-toast';
import { useLanguage } from '../context/LanguageContext';

const UserRegister = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [loading, setLoading] = React.useState(false);
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      return toast.error(t('passwords_not_match') || 'Passwords do not match');
    }

    setLoading(true);
    try {
      const { data } = await API.post('/auth/register', {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password
      });

      localStorage.setItem('user_auth', 'true');
      localStorage.setItem('user_token', data.token);
      localStorage.setItem('user_name', data.name);
      localStorage.setItem('user_email', data.email);
      
      toast.success(t('registration_success_msg'));
      navigate('/user/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || t('registration_failed_msg'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#1A1A1A] p-6 font-sans relative overflow-hidden">
      {/* Background Visual Effects */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4 pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm relative z-10"
      >
        <div className="bg-white/5 backdrop-blur-2xl p-6 md:px-8 md:py-6 rounded-[40px] border border-white/10 shadow-2xl relative overflow-hidden">
          {/* Header */}
          <div className="text-center mb-4 flex flex-col items-center justify-center">
            <Logo 
              textColor="text-white" 
              subtext={t('customer_portal_subtitle')} 
              className="justify-center mb-1 scale-90 md:scale-100" 
            />
            <h1 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight mb-0.5 pt-2">{t('create_account_title')}</h1>
            <p className="text-[9px] md:text-[10px] font-bold text-white/40 uppercase tracking-widest">{t('join_oxidur_subtitle')}</p>
          </div>

          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-12 flex flex-col items-center gap-6"
              >
                <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin shadow-xl shadow-primary/20" />
                <span className="text-primary font-black text-xs uppercase tracking-widest animate-pulse">{t('creating_account_status')}</span>
              </motion.div>
            ) : (
              <motion.form 
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={handleRegister} 
                className="space-y-2 md:space-y-3"
              >
                <div className="space-y-1">
                  <label className="text-[9px] font-black text-white/40 uppercase tracking-widest ml-1">{t('full_name_label')}</label>
                  <div className="relative group">
                    <User className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-primary transition-colors" size={16} />
                    <input 
                      type="text" name="name" required
                      value={formData.name} onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-14 pr-6 text-white text-sm font-bold placeholder:text-white/20 focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all"
                      placeholder={t('placeholder_name')}
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-black text-white/40 uppercase tracking-widest ml-1">{t('email_address_label')}</label>
                  <div className="relative group">
                    <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-primary transition-colors" size={16} />
                    <input 
                      type="email" name="email" required
                      value={formData.email} onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-14 pr-6 text-white text-sm font-bold placeholder:text-white/20 focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all"
                      placeholder={t('account_email_placeholder')}
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-black text-white/40 uppercase tracking-widest ml-1">{t('mobile_number_label')}</label>
                  <div className="relative group">
                    <Phone className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-primary transition-colors" size={16} />
                    <input 
                      type="tel" name="phone" required
                      value={formData.phone} onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-14 pr-6 text-white text-sm font-bold placeholder:text-white/20 focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all"
                      placeholder={t('placeholder_phone')}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[9px] font-black text-white/40 uppercase tracking-widest ml-1">{t('password_label')}</label>
                    <input 
                      type="password" name="password" required
                      value={formData.password} onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 px-6 text-white text-sm font-bold placeholder:text-white/20 focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-black text-white/40 uppercase tracking-widest ml-1">{t('confirm_label')}</label>
                    <input 
                      type="password" name="confirmPassword" required
                      value={formData.confirmPassword} onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 px-6 text-white text-sm font-bold placeholder:text-white/20 focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full btn-primary py-3.5 rounded-2xl text-xs font-black uppercase tracking-[0.2em] shadow-xl shadow-primary/20 flex items-center justify-center gap-4 group mt-2 active:scale-95 transition-transform"
                >
                  {t('create_account_btn')}
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          <div className="mt-4 pt-4 border-t border-white/5 text-center">
            <p className="text-[9px] font-bold text-white/40 uppercase tracking-widest mb-3">
              {t('already_have_account_msg')} <Link to="/user/login" className="text-primary hover:underline">{t('sign_in_btn')}</Link>
            </p>
            
            <Link to="/" className="text-[9px] font-black text-white/20 uppercase tracking-[0.4em] hover:text-white transition-colors flex items-center justify-center gap-2">
              <ShoppingBag size={14} /> {t('storefront_link')}
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default UserRegister;
