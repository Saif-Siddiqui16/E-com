import React, { useState, useEffect } from 'react';
import { Search, Mail, Phone, Download, User, ArrowUpRight, Star, X, Check, ShoppingBag, MapPin, ChevronRight, Plus, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import API from '../utils/api';
import toast from 'react-hot-toast';
import { useLanguage } from '../context/LanguageContext';

const GET_STATUS_CFG = (t) => ({
  [t('status_loyal')]:     { color: 'bg-primary/10 text-primary border-primary/20',   icon: <Star size={9} className="fill-primary" /> },
  [t('status_active')]:    { color: 'bg-green-100 text-green-700 border-green-200',   icon: null },
  [t('status_new_user')]:  { color: 'bg-blue-100 text-blue-700 border-blue-200',      icon: null },
  [t('status_inactive_user')]: { color: 'bg-gray-100 text-gray-500 border-gray-200',  icon: null },
});

/* ── Main Component ── */
const AdminCustomers = () => {
  const { t } = useLanguage();
  const STATUS_CFG = GET_STATUS_CFG(t);
  const ALL_TAB_LABEL = t('all_label') || 'All';
  const TABS = [ALL_TAB_LABEL, t('status_loyal'), t('status_active'), t('status_new_user'), t('status_inactive_user')];

  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState(ALL_TAB_LABEL);
  const [currentPage, setCurrentPage] = useState(1);
  const PER_PAGE = 8;

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const [userRes, orderRes] = await Promise.all([
        API.get('/auth/users'),
        API.get('/orders')
      ]);
      
      const users = userRes.data;
      const allOrders = orderRes.data;

      // Normalize data and calculate spent and orders from fetched orders
      const data = users.map(u => {
        const userOrders = allOrders.filter((o) => {
          const orderUserId = o.user?._id || o.user;
          const sameUser = orderUserId && String(orderUserId) === String(u._id);
          const sameEmail = o.customerEmail && u.email && String(o.customerEmail).toLowerCase() === String(u.email).toLowerCase();
          return (sameUser || sameEmail) && o.status !== 'Cancelled';
        });
        const spent = userOrders.reduce((sum, o) => sum + (o.totalPrice || 0), 0);
        
        return {
          ...u,
          id: u._id,
          initial: u.name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U',
          spent: spent,
          orders: userOrders.length,
          status: u.role === 'admin' ? t('status_loyal') : (userOrders.length > 0 ? t('status_active') : t('status_new_user'))
        };
      });
      setCustomers(data);
    } catch (err) {
      toast.error(t('failed_load_customers') || 'Failed to load customers');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filtered = customers.filter(c => {
    const matchTab = activeTab === ALL_TAB_LABEL || c.status === activeTab;
    const q = searchTerm.toLowerCase();
    return matchTab && (!q || c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q));
  });

  const totalPages = Math.ceil(filtered.length / PER_PAGE) || 1;
  const paginated = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  const [selectedCustomer, setSelectedCustomer] = useState(null);

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 font-sans pb-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-black text-dark tracking-tighter uppercase leading-none">
            {t('customer_database_header')?.split(' ')[0]} <span className="text-primary italic">{t('customer_database_header')?.split(' ').slice(1).join(' ')}</span>
          </h1>
          <p className="text-gray-400 text-xs mt-1 font-bold">{t('manage_users_subtitle')}</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => toast.success(t('export_csv_started') || 'CSV Export started...')} className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-xl text-[10px] font-black uppercase tracking-widest hover:border-primary transition-all">
            <Download size={14} /> {t('export_list_btn')}
          </button>
        </div>
      </div>

      <div className="bg-white px-4 py-3 rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-3 items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
            <input 
               type="text" placeholder={t('search_by_name_email') || "Search by name or email..."} 
               className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-transparent rounded-xl text-xs font-bold outline-none focus:border-primary" 
               value={searchTerm} onChange={e => {setSearchTerm(e.target.value); setCurrentPage(1);}} 
            />
          </div>
          <div className="bg-gray-100 p-1 rounded-xl flex items-center gap-0.5 overflow-x-auto no-scrollbar">
            {TABS.map(t_label => (
              <button 
                 key={t_label} onClick={() => { setActiveTab(t_label); setCurrentPage(1); }} 
                 className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeTab === t_label ? 'bg-white text-primary shadow-sm' : 'text-gray-400 hover:text-dark'}`}
              >{t_label}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden relative min-h-[400px]">
        {loading && (
          <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] z-10 flex items-center justify-center">
            <Loader2 className="animate-spin text-primary" size={40} />
          </div>
        )}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b border-gray-50 bg-gray-50/80">
                {[t('customer_details_col'), t('contact_info_col'), t('activity_col'), t('spend_col'), t('status_label'), t('profile_col')].map((h, i) => (
                  <th key={h} className={`px-4 py-3 text-[9px] font-black text-gray-400 uppercase tracking-widest ${i === 5 ? 'text-right' : 'text-left'}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {paginated.length === 0 ? (
                <tr><td colSpan={6} className="px-4 py-20 text-center text-[10px] font-black uppercase text-gray-300">{t('no_customers_found')}</td></tr>
              ) : paginated.map(customer => {
                const cfg = STATUS_CFG[customer.status] || { color: 'bg-gray-100 text-gray-500' };
                return (
                  <tr key={customer.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-slate-100 rounded-xl flex items-center justify-center font-black text-slate-400 text-[10px] uppercase">{customer.initial}</div>
                        <div>
                          <p className="font-black text-dark text-[11px] uppercase leading-none">{customer.name}</p>
                          <p className="text-[9px] text-primary font-black opacity-60 uppercase mt-1">ID: {customer.id.slice(-6)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5"><Mail size={10} className="text-primary opacity-40" /><span className="text-[10px] font-bold text-gray-500">{customer.email}</span></div>
                        <div className="flex items-center gap-1.5"><Phone size={10} className="text-primary opacity-40" /><span className="text-[10px] font-bold text-gray-500">{customer.phone || t('no_phone_label') || 'No phone'}</span></div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                       <span className="text-[10px] font-black text-dark block">{customer.orders} {t('orders_label')}</span>
                       <span className="text-[9px] font-bold text-gray-400">{t('recent_behavior_label')}</span>
                    </td>
                    <td className="px-4 py-4 font-black text-dark text-xs">${customer.spent.toLocaleString()}</td>
                    <td className="px-4 py-4">
                       <span className={`px-2 py-1 rounded-full text-[9px] font-black uppercase border flex items-center gap-1 w-fit ${cfg.color}`}>
                          {cfg.icon}{customer.status}
                       </span>
                    </td>
                    <td className="px-4 py-4 text-right">
                       <button onClick={() => setSelectedCustomer(customer)} className="p-2 bg-slate-100 text-slate-400 hover:text-primary rounded-lg transition-all active:scale-90"><ArrowUpRight size={14} /></button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="px-5 py-3 border-t border-gray-50 bg-gray-50/30 flex items-center justify-between">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{t('total_label') || 'Total'}: {filtered.length} {t('users_label') || 'Users'}</span>
            <div className="flex items-center gap-1.5">
               <button disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)} className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center disabled:opacity-30 hover:border-primary transition-all">
                  <ChevronRight size={14} className="rotate-180" />
               </button>
               <span className="text-[10px] font-black text-gray-400 uppercase px-2">{t('page_label')} {currentPage} {t('of_label')} {totalPages}</span>
               <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(currentPage + 1)} className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center disabled:opacity-30 hover:border-primary transition-all">
                  <ChevronRight size={14} />
               </button>
            </div>
        </div>
      </div>

      {/* Customer Detail Drawer/Modal */}
      <AnimatePresence>
        {selectedCustomer && (
          <>
            <motion.div 
               initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
               onClick={() => setSelectedCustomer(null)}
               className="fixed inset-0 bg-dark/20 backdrop-blur-sm z-[100]" 
            />
            <motion.div 
               initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
               transition={{ type: 'spring', damping: 25, stiffness: 200 }}
               className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-[110] shadow-2xl border-l border-gray-100 overflow-y-auto"
            >
               <div className="p-8">
                  <div className="flex items-center justify-between mb-10">
                    <span className="text-[10px] font-black text-primary uppercase tracking-widest bg-primary/5 px-4 py-2 rounded-full border border-primary/10">{t('customer_profile_title')}</span>
                    <button onClick={() => setSelectedCustomer(null)} className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 hover:text-dark hover:rotate-90 transition-all"><X size={18} /></button>
                  </div>

                  {/* Profile Info */}
                  <div className="flex flex-col items-center text-center space-y-4 mb-10">
                     <div className="w-24 h-24 bg-slate-100 rounded-[32px] border-4 border-white shadow-xl flex items-center justify-center text-3xl font-black text-slate-400">{selectedCustomer.initial}</div>
                     <div>
                        <h2 className="text-2xl font-black text-dark uppercase tracking-tight leading-none">{selectedCustomer.name}</h2>
                        <p className="text-primary font-black text-[10px] uppercase mt-2 tracking-widest">{selectedCustomer.email}</p>
                     </div>
                     <div className="flex items-center gap-2">
                        <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase border italic ${STATUS_CFG[selectedCustomer.status]?.color || 'bg-gray-100 border-gray-200'}`}>
                           {selectedCustomer.status} {t('customer_label') || 'Customer'}
                        </span>
                     </div>
                  </div>

                  {/* Statistics Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-10">
                     <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                        <ShoppingBag size={18} className="text-primary mb-3" />
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{t('total_orders_label')}</p>
                        <p className="text-xl font-black text-dark">{selectedCustomer.orders}</p>
                     </div>
                     <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                        <MapPin size={18} className="text-primary mb-3" />
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{t('total_spent_label')}</p>
                        <p className="text-xl font-black text-dark">${selectedCustomer.spent.toLocaleString()}</p>
                     </div>
                  </div>

                  {/* Details List */}
                   <div className="space-y-6">
                     <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('contact_details_label') || 'Contact Details'}</label>
                        <div className="bg-gray-50 p-5 rounded-2xl space-y-3">
                           <div className="flex items-center justify-between">
                              <span className="text-[10px] font-bold text-gray-400 uppercase">{t('email_label')}</span>
                              <span className="text-[10px] font-black text-dark">{selectedCustomer.email}</span>
                           </div>
                           <div className="flex items-center justify-between">
                              <span className="text-[10px] font-bold text-gray-400 uppercase">{t('phone_label')}</span>
                              <span className="text-[10px] font-black text-dark">{selectedCustomer.phone || '--'}</span>
                           </div>
                        </div>
                     </div>

                     <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('account_info_label')}</label>
                        <div className="bg-gray-50 p-5 rounded-2xl space-y-3">
                           <div className="flex items-center justify-between">
                              <span className="text-[10px] font-bold text-gray-400 uppercase">{t('role_label') || 'Role'}</span>
                              <span className="text-[10px] font-black text-primary uppercase italic">{selectedCustomer.role}</span>
                           </div>
                           <div className="flex items-center justify-between">
                              <span className="text-[10px] font-bold text-gray-400 uppercase">{t('reg_date_label')}</span>
                              <span className="text-[10px] font-black text-dark">{new Date(selectedCustomer.createdAt).toLocaleDateString()}</span>
                           </div>
                        </div>
                     </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-10 pt-8 border-t border-gray-100 flex flex-col gap-3">
                     <button onClick={() => toast.success(`${t('email_invitation_sent')} ${selectedCustomer.name}`)} className="w-full py-4 bg-dark text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-black transition-all flex items-center justify-center gap-2">
                        <Mail size={14} /> {t('send_promo_email_btn')}
                     </button>
                     <button onClick={() => setSelectedCustomer(null)} className="w-full py-4 bg-white border border-gray-100 text-slate-400 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:border-red-100 hover:text-red-500 transition-all">
                        {t('close_profile_btn')}
                     </button>
                  </div>
               </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </motion.div>
  );
};

export default AdminCustomers;
