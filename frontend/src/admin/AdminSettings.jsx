import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bell, Shield, CreditCard, Truck, Globe, 
  ChevronRight, Database, Zap, Lock, User,
  Save, Loader2, CheckCircle2, Info
} from 'lucide-react';
import API from '../utils/api';
import toast from 'react-hot-toast';
import { useLanguage } from '../context/LanguageContext';

const DUMMY_ADMIN_PROFILE = {
  name: 'Super Admin',
  email: 'admin@oxidur.com',
  role: 'Super Admin',
  createdAt: '2026-01-01T00:00:00.000Z',
  password: '',
};

const AdminSettings = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('General');
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  /* Live State */
  const [config, setConfig] = useState({
    storeName: '',
    contactEmail: '',
    contactPhone: '',
    bannerText: '',
    taxRate: 0,
    shippingFee: 0,
    globalDiscount: 0
  });

  const [adminData, setAdminData] = useState(DUMMY_ADMIN_PROFILE);

  const fetchConfig = async () => {
    try {
      setLoading(true);
      const res = await API.get('/config');
      if (res.data) {
        setConfig({
          storeName: res.data.storeName || '',
          contactEmail: res.data.contactEmail || '',
          contactPhone: res.data.contactPhone || '',
          bannerText: res.data.bannerText || '',
          taxRate: res.data.taxRate || 0,
          shippingFee: res.data.shippingFee || 0,
          globalDiscount: res.data.globalDiscount || 0
        });
      }
    } catch (err) {
      toast.error(t('settings_load_failed') || 'Failed to load settings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConfig();
  }, []);

  const handleSave = async () => {
    try {
      setIsSaving(true);
      if (activeTab === 'Profile') {
        // Temporary: keep a fixed admin-only profile in Settings.
        setAdminData(prev => ({ ...prev, password: '' }));
        toast.success(t('profile_updated_msg'));
      } else {
        await API.put('/config', config);
        toast.success(t('settings_updated_msg'));
      }
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      toast.error(err.response?.data?.message || t('config_save_failed'));
    } finally {
      setIsSaving(false);
    }
  };

  const tabs = [
    { id: 'General', label: t('store_identity_tab'), icon: Globe },
    { id: 'Commerce', label: t('taxes_fees_tab'), icon: CreditCard },
    { id: 'Profile', label: t('my_profile_tab'), icon: User },
    { id: 'Security', label: t('access_control_tab'), icon: Shield }
  ];

  if (loading) return (
    <div className="flex h-96 items-center justify-center">
      <Loader2 className="animate-spin text-primary" size={40} />
    </div>
  );

  return (
    <div className="font-sans pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-10">
        <div>
          <h1 className="text-3xl font-black uppercase tracking-tighter leading-none text-dark">
            {t('system_settings_header')?.split(' ')[0]} <span className="text-primary italic">{t('system_settings_header')?.split(' ').slice(1).join(' ')}</span>
          </h1>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mt-2 block border-l-2 border-primary/20 pl-3">
             {t('technical_orch_subtitle')}
          </p>
        </div>

        <button 
          onClick={handleSave}
          disabled={isSaving}
          className={`flex items-center gap-2 px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all shadow-xl ${
            saveSuccess 
            ? 'bg-green-500 text-white shadow-green-500/20' 
            : 'bg-dark text-white shadow-dark/20 hover:bg-black active:scale-95'
          }`}
        >
          {isSaving ? <Loader2 size={16} className="animate-spin" /> : saveSuccess ? <CheckCircle2 size={16} /> : <Save size={16} className="text-primary" />}
          {isSaving ? t('syncing_status') : saveSuccess ? t('success_status') : t('save_config_btn')}
        </button>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Navigation Tabs */}
        <div className="lg:col-span-1 space-y-1.5 h-fit">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all border group ${
                activeTab === tab.id 
                ? 'bg-white border-primary/20 text-primary shadow-xl shadow-primary/5 translate-x-1' 
                : 'bg-transparent border-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              <div className="flex items-center gap-3">
                <tab.icon size={16} className={activeTab === tab.id ? 'text-primary' : 'text-slate-300 group-hover:text-slate-500'} />
                <div className="flex flex-col items-start leading-none">
                    <span className="font-black text-[11px] uppercase tracking-widest leading-none">{tab.label}</span>
                </div>
              </div>
              <ChevronRight size={14} className={activeTab === tab.id ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'} />
            </button>
          ))}
          
          <div className="mt-8 p-5 bg-[#111] rounded-3xl border border-white/5 shadow-2xl relative group overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full blur-[40px] translate-x-1/2 -translate-y-1/2" />
            <div className="flex items-center gap-3 relative z-10">
               <div className="w-8 h-8 bg-white/5 rounded-xl flex items-center justify-center text-primary border border-white/5"><Database size={14} /></div>
               <div>
                  <p className="text-[10px] font-black text-white uppercase leading-none">{t('node_status_label') || 'Node Status'}</p>
                  <p className="text-[8px] font-black text-green-500 uppercase mt-1 flex items-center gap-1.5">
                     <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" /> {t('connection_established') || 'Connection Established'}
                  </p>
               </div>
            </div>
          </div>
        </div>

        {/* Content Box */}
        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
             <motion.div 
               key={activeTab}
               initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} exit={{opacity:0, x:-20}}
               className="bg-white border border-slate-100 rounded-[40px] shadow-2xl shadow-slate-200/40 p-8 md:p-12 min-h-[500px]"
             >
                {activeTab === 'General' && (
                  <div className="space-y-8">
                    <div className="flex flex-col gap-1 mb-8">
                       <span className="text-primary font-black text-[10px] uppercase tracking-[0.3em]">{t('identity_profile_label')}</span>
                       <h2 className="text-2xl font-black uppercase text-dark tracking-tight leading-none">{t('global_metadata_label')}</h2>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      <Field label={t('store_name_label')} val={config.storeName} onChange={v => setConfig({...config, storeName: v})} />
                      <Field label={t('contact_email_label')} val={config.contactEmail} type="email" onChange={v => setConfig({...config, contactEmail: v})} />
                      <Field label={t('support_phone_label')} val={config.contactPhone} onChange={v => setConfig({...config, contactPhone: v})} />
                      <Field label={t('top_banner_label')} val={config.bannerText} onChange={v => setConfig({...config, bannerText: v})} />
                    </div>
                  </div>
                )}

                {activeTab === 'Commerce' && (
                  <div className="space-y-8">
                    <div className="mb-8">
                       <span className="text-primary font-black text-[10px] uppercase tracking-[0.3em]">{t('fiscal_logic_label')}</span>
                       <h2 className="text-2xl font-black uppercase text-dark tracking-tight leading-none mt-1">{t('rates_adj_label')}</h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                       <Field label={t('tax_rate_label')} type="number" val={config.taxRate} onChange={v => setConfig({...config, taxRate: Number(v)})} />
                       <Field label={t('fixed_shipping_label')} type="number" val={config.shippingFee} onChange={v => setConfig({...config, shippingFee: Number(v)})} />
                       <Field label={t('global_discount_label')} type="number" val={config.globalDiscount} onChange={v => setConfig({...config, globalDiscount: Number(v)})} />
                    </div>
                    <div className="p-6 bg-slate-50 rounded-3xl border border-dashed border-slate-200 mt-8">
                        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-tight text-center">
                           {t('adjustments_notice')}
                        </p>
                    </div>
                  </div>
                )}

                {activeTab === 'Profile' && (
                  <div className="space-y-8">
                    <div className="flex flex-col gap-1 mb-8">
                       <span className="text-primary font-black text-[10px] uppercase tracking-[0.3em]">{t('admin_account_label')}</span>
                       <h2 className="text-2xl font-black uppercase text-dark tracking-tight leading-none">{t('full_profile_label')}</h2>
                    </div>
                    
                    <div className="p-8 bg-slate-50 rounded-[32px] border border-slate-100 relative overflow-hidden">
                       <div className="absolute top-0 right-0 p-8 opacity-5">
                          <User size={120} />
                       </div>
                       
                       <div className="grid md:grid-cols-2 gap-8 relative z-10">
                          <div className="space-y-6">
                             <div>
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1.5">{t('official_name_label')}</p>
                                <p className="text-sm font-black text-dark uppercase">{adminData.name || t('loading')}</p>
                             </div>
                             <div>
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1.5">{t('security_email_label')}</p>
                                <p className="text-sm font-bold text-slate-600">{adminData.email || t('loading')}</p>
                             </div>
                          </div>
                          <div className="space-y-6">
                             <div>
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1.5">{t('system_role_label')}</p>
                                <span className="px-3 py-1 bg-primary text-white rounded-full text-[9px] font-black uppercase tracking-widest italic">{adminData.role || 'Super Admin'}</span>
                             </div>
                             <div>
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1.5">{t('account_created_label')}</p>
                                <p className="text-sm font-bold text-slate-600">{adminData.createdAt ? new Date(adminData.createdAt).toLocaleDateString() : 'N/A'}</p>
                             </div>
                          </div>
                       </div>
                    </div>

                    <div className="space-y-6 pt-4">
                       <h3 className="text-[10px] font-black text-dark uppercase tracking-widest flex items-center gap-2">
                          <Zap size={14} className="text-primary" /> {t('quick_update_label')}
                       </h3>
                       <div className="grid md:grid-cols-2 gap-6">
                          <Field label={t('display_name_label')} val={adminData.name} onChange={v => setAdminData({...adminData, name: v})} />
                          <Field label={t('contact_email_label')} val={adminData.email} onChange={v => setAdminData({...adminData, email: v})} />
                       </div>
                       
                       <div className="pt-4 space-y-4">
                          <h3 className="text-[10px] font-black text-dark uppercase tracking-widest flex items-center gap-2">
                             <Lock size={14} className="text-primary" /> {t('security_update_label')}
                          </h3>
                           <div className="grid md:grid-cols-2 gap-6">
                             <Field 
                                label={t('update_password_label')} 
                                type="password" 
                                placeholder={t('enter_name_placeholder')} 
                                val={adminData.password} 
                                onChange={v => setAdminData({...adminData, password: v})} 
                             />
                             <div className="flex items-center p-6 bg-amber-50 rounded-3xl border border-amber-100 gap-4">
                                <Info size={18} className="text-amber-600 flex-shrink-0" />
                                <p className="text-[9px] font-bold text-amber-700 uppercase tracking-tight leading-relaxed">
                                   {t('leave_blank_notice')}
                                </p>
                             </div>
                          </div>
                       </div>

                       <div className="p-6 bg-slate-50 rounded-3xl border border-slate-200 flex items-center gap-4">
                          <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center text-slate-400 shadow-sm"><Zap size={18}/></div>
                          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-relaxed">
                             {t('sync_notice')}
                          </p>
                       </div>
                    </div>
                  </div>
                )}

                {activeTab === 'Security' && (
                   <div className="space-y-6 max-w-md">
                      <div className="mb-8">
                        <span className="text-primary font-black text-[10px] uppercase tracking-[0.3em]">{t('vault_access_label')}</span>
                        <h2 className="text-2xl font-black uppercase text-dark tracking-tight leading-none mt-1">{t('credentials_control_label')}</h2>
                      </div>
                      <div className="p-6 bg-amber-50 rounded-3xl border border-amber-100 flex items-start gap-4">
                         <Shield className="text-amber-600 flex-shrink-0" size={20} />
                         <div>
                            <p className="text-[11px] font-black text-amber-900 uppercase leading-tight">{t('advanced_protection_label')}</p>
                            <p className="text-[10px] font-bold text-amber-700/70 uppercase tracking-tighter mt-1">{t('rotation_notice')}</p>
                         </div>
                      </div>
                      <Field label={t('admin_user_label') || 'Admin User'} val="admin@oxidur.com" disabled />
                      <Field label={t('update_password_label')} type="password" placeholder="••••••••" />
                   </div>
                )}
             </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const Field = ({ label, val, type = 'text', onChange, placeholder, disabled }) => (
  <div className="space-y-2">
    <label className="text-[10px] font-black uppercase text-slate-400 block ml-1 tracking-widest">{label}</label>
    <input 
      type={type} 
      value={val} 
      disabled={disabled}
      placeholder={placeholder}
      onChange={e => onChange && onChange(e.target.value)}
      className={`w-full bg-slate-50 border border-slate-100 p-4 rounded-2xl text-xs font-bold text-dark focus:outline-none focus:border-primary focus:bg-white transition-all shadow-sm ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    />
  </div>
);

export default AdminSettings;
