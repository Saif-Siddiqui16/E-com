import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingCart, DollarSign, Package, AlertTriangle, ArrowUpRight,
  TrendingUp, Truck, Check, X, Clock, ChevronRight, Users, Bell, 
  MapPin, ShoppingBag, Zap, Award, Plus, Star, ShieldCheck, Loader2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import API from '../utils/api';
import toast from 'react-hot-toast';
import { useLanguage } from '../context/LanguageContext';

const GET_ST_CFG = (t) => ({
  [t('pending_status') || 'Pending']:   { color: 'bg-amber-100 text-amber-700 border-amber-200',  icon: <Clock size={11} /> },
  [t('in_transit_status') || 'In Transit']:  { color: 'bg-blue-100 text-blue-700 border-blue-200',    icon: <Truck size={11} /> },
  [t('delivered_status') || 'Delivered']: { color: 'bg-green-100 text-green-700 border-green-200',  icon: <Check size={11} /> },
  [t('cancelled_status') || 'Cancelled']: { color: 'bg-red-100 text-red-600 border-red-200',      icon: <X size={11} /> },
});

const AdminDashboard = () => {
  const { t } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState([]);
  const [recentOrders, setRecentOrders] = useState([]);
  const [criticalStock, setCriticalStock] = useState([]);
  const [totalRevenue, setTotalRevenue] = useState(0);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [orderRes, prodRes, userRes] = await Promise.all([
        API.get('/orders'),
        API.get('/products'),
        API.get('/auth/users')
      ]);

      const orders = orderRes.data;
      const products = prodRes.data;
      const users = userRes.data;

      // 1. Calculate Stats
      const today = new Date().toLocaleDateString();
      const ordersToday = orders.filter(o => new Date(o.createdAt).toLocaleDateString() === today).length;
      const revenue = orders.filter(o => o.status !== 'Cancelled').reduce((acc, o) => acc + o.totalPrice, 0);
      const lowStockCount = products.filter(p => p.stock <= 5).length;
      const customersCount = users.length;

      setTotalRevenue(revenue);
      setStats([
        { label: t('orders_today_label'), value: ordersToday.toString(), sub: `${t('total_label') || 'Total'}: ${orders.length}`, icon: ShoppingBag, color: 'text-primary', bg: 'bg-primary/5', trend: ordersToday > 0 ? `+${ordersToday}` : '0', highlight: true },
        { label: t('total_revenue') || 'Revenue', value: `$${revenue.toLocaleString()}`, sub: t('lifetime_label'), icon: DollarSign, color: 'text-dark', bg: 'bg-slate-100', trend: '+100%' },
        { label: t('low_stock') || 'Low Stock', value: lowStockCount.toString(), sub: t('needs_refill_label'), icon: AlertTriangle, color: 'text-red-500', bg: 'bg-red-50', trend: lowStockCount > 0 ? `-${lowStockCount}` : 'OK' },
        { label: t('total_customers') || 'Total Users', value: customersCount.toString(), sub: t('registered_label'), icon: Users, color: 'text-dark', bg: 'bg-slate-100', trend: `+${customersCount}` },
      ]);

      // 2. Recent Transactions
      setRecentOrders(orders.slice(0, 5).map(o => ({
        id: `#${o._id.slice(-6).toUpperCase()}`,
        client: o.user?.name || (t('guest_label') || 'Guest'),
        amount: `$${o.totalPrice.toLocaleString()}`,
        method: o.paymentMethod || 'CASH',
        status: o.status === 'Delivered' ? (t('paid_status') || 'PAID') : (t('pending_status_cap') || 'PENDING'),
        time: new Date(o.createdAt).toLocaleDateString() + ' ' + new Date(o.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      })));

      // 3. Critical Stock
      setCriticalStock(products.filter(p => p.stock <= 10).slice(0, 3));

    } catch (err) {
      toast.error(t('sync_stats_failed'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="space-y-6 font-sans pb-10"
    >
      {/* Premium Header Banner */}
      <div className="relative p-5 sm:p-7 md:p-10 rounded-[28px] sm:rounded-[34px] md:rounded-[40px] bg-dark text-white overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/20 to-transparent pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-primary/10 rounded-full blur-[80px] pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2 mb-4">
               <ShieldCheck className="text-primary" size={20} />
               <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/50">OXIDUR® PLATFORM v4.2</span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tighter uppercase leading-none">
              {t('welcome') || 'Welcome'}, <span className="text-primary">{t('admin_label') || 'Admin'}</span>
            </h1>
            <p className="text-[10px] sm:text-xs md:text-sm font-bold text-white/40 uppercase tracking-wider sm:tracking-widest mt-1">{t('dashboard_subtitle')}</p>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 w-full md:w-auto">
            <div className="text-right hidden md:block border-r border-white/10 pr-6 mr-2">
               <p className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-1">{t('db_sync_label') || 'Database Sync'}</p>
               <div className="flex items-center gap-2 justify-end">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs font-black uppercase tracking-widest">{t('live_status') || 'Live'}</span>
               </div>
            </div>
            <Link to="/admin/orders" className="flex items-center justify-center gap-3 w-full sm:w-auto px-5 sm:px-8 py-4 sm:py-5 bg-primary text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:brightness-110 transition-all shadow-xl shadow-primary/25 active:scale-95">
               <Package size={18} /> {t('manage_orders_btn')}
            </Link>
          </div>
        </div>
      </div>

      {loading && (
        <div className="flex items-center justify-center p-20">
           <Loader2 className="animate-spin text-primary" size={40} />
        </div>
      )}

      {!loading && (
        <>
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {stats.map((stat, i) => {
              const IconComp = stat.icon;
              return (
                <motion.div
                  key={i}
                  whileHover={{ y: -4 }}
                  className={`p-4 sm:p-6 rounded-[24px] sm:rounded-[32px] border transition-all duration-500 relative overflow-hidden ${
                    stat.highlight
                      ? 'bg-primary text-white border-primary shadow-2xl shadow-primary/30'
                      : 'bg-white border-slate-100 text-dark shadow-sm hover:shadow-xl hover:border-primary/20'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4 relative z-10">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.highlight ? 'bg-white/20' : stat.bg || 'bg-gray-50'}`}>
                      {IconComp && <IconComp size={18} className={stat.highlight ? 'text-white' : stat.color || 'text-dark'} />}
                    </div>
                    <div className={`flex items-center gap-0.5 text-[10px] font-black px-2 py-1 rounded-lg ${
                        stat.highlight ? 'bg-white/20 text-white' : (stat.trend || '').startsWith('+') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                    }`}>
                       <TrendingUp size={10} className={(stat.trend || '').startsWith('+') ? '' : 'rotate-180'} />
                       {stat.trend}
                    </div>
                  </div>
                  <div className="relative z-10">
                     <div className="text-2xl sm:text-3xl font-black tracking-tighter leading-none mb-1 break-words">{stat.value}</div>
                     <div className={`text-[10px] font-black uppercase tracking-widest ${stat.highlight ? 'text-white/70' : 'text-slate-400'}`}>{stat.label}</div>
                     <div className={`text-[9px] font-bold mt-1 uppercase tracking-wider ${stat.highlight ? 'text-white/50' : 'text-slate-300'}`}>{stat.sub}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-3 gap-6 items-start">
            {/* Financial Ledger / Recent Orders Table */}
            <div className="lg:col-span-2 bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden flex flex-col">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 sm:px-6 md:px-8 py-5 sm:py-6 border-b border-slate-50 bg-slate-50/30">
                <div>
                  <h2 className="font-black text-dark uppercase tracking-[0.2em] text-[11px]">{t('financial_tracking_header')}</h2>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">{t('log_subtitle')}</p>
                </div>
                <div className="flex gap-2">
                   <div className="hidden sm:flex items-center gap-4 border-r border-slate-200 pr-6 mr-2 text-right">
                      <div>
                         <p className="text-[8px] font-black text-slate-300 uppercase mb-1">{t('verified_revenue_label')}</p>
                         <p className="text-xs font-black text-green-600 tracking-tight">${totalRevenue.toLocaleString()}.00</p>
                      </div>
                   </div>
                   <Link to="/admin/orders" className="p-3 bg-white border border-slate-100 rounded-xl text-slate-400 hover:text-primary transition-all shadow-sm group">
                      <ChevronRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
                   </Link>
                </div>
              </div>
              <div className="overflow-x-auto flex-1">
                <table className="w-full text-left min-w-[700px]">
                  <thead>
                    <tr className="border-b border-slate-50 bg-slate-50/20">
                      {[t('date'), t('id'), t('client'), t('amount'), t('method'), t('status')].map(h => (
                        <th key={h} className="px-4 sm:px-8 py-4 sm:py-5 text-[9px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {recentOrders.length === 0 ? (
                      <tr><td colSpan={6} className="px-4 sm:px-8 py-10 text-center text-[10px] font-black uppercase text-slate-300">{t('no_transactions_msg')}</td></tr>
                    ) : recentOrders.map((row, i) => (
                      <tr key={i} className="hover:bg-slate-50/50 transition-all group">
                        <td className="px-4 sm:px-8 py-4 sm:py-5 text-[10px] font-black text-slate-400 uppercase whitespace-nowrap">{row.time}</td>
                        <td className="px-4 sm:px-8 py-4 sm:py-5 font-black text-dark text-[11px] tracking-tight">{row.id}</td>
                        <td className="px-4 sm:px-8 py-4 sm:py-5 text-[11px] font-black text-dark uppercase truncate max-w-[120px]">{row.client}</td>
                        <td className="px-4 sm:px-8 py-4 sm:py-5 text-[11px] font-black text-dark">{row.amount}</td>
                        <td className="px-4 sm:px-8 py-4 sm:py-5">
                           <span className="text-[9px] font-black text-slate-900 uppercase">{row.method}</span>
                        </td>
                        <td className="px-4 sm:px-8 py-4 sm:py-5">
                           <span className={`px-2.5 py-1 rounded-xl text-[8px] font-black uppercase tracking-widest border ${
                              row.status === 'PAID' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-amber-50 text-amber-600 border-amber-100'
                           }`}>
                              {row.status}
                           </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
               <div className="bg-[#111] rounded-[28px] sm:rounded-[40px] p-5 sm:p-8 text-white shadow-2xl relative overflow-hidden min-h-[300px]">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-[50px] pointer-events-none" />
                   <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
                     <div className="flex items-center gap-3">
                        <AlertTriangle size={18} className="text-primary" />
                        <h2 className="font-black text-[11px] uppercase tracking-[0.25em] leading-none">{t('stock_radar_header')}</h2>
                     </div>
                     <Link to="/admin/products" className="text-white/40 hover:text-white transition-all"><ArrowUpRight size={16}/></Link>
                  </div>
                  <div className="space-y-6">
                    {criticalStock.length === 0 && <p className="text-white/20 text-[10px] uppercase font-black">{t('safety_margins_msg')}</p>}
                    {criticalStock.map((item, i) => (
                       <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.1 }} key={i} className="space-y-2">
                        <div className="flex justify-between items-center">
                           <span className="text-white/80 text-[10px] font-black uppercase truncate max-w-[150px]">{item.name}</span>
                           <span className={`text-[9px] font-black px-2 py-1 rounded-lg border uppercase ${item.stock <= 0 ? 'bg-red-500/20 text-red-400 border-red-500/30' : 'text-primary border-primary/30'}`}>
                              {item.stock} {t('units_label') || 'Units'}
                           </span>
                        </div>
                        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                          <div className={`h-full ${item.stock <= 5 ? 'bg-red-500' : 'bg-primary'}`} style={{ width: `${(item.stock / 20) * 100}%` }} />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                   <Link to="/admin/products" className="w-full flex items-center justify-center gap-3 mt-8 py-4 bg-white/5 hover:bg-white text-white hover:text-dark border border-white/10 hover:border-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all">
                    {t('manage_products_btn')} <ChevronRight size={14} />
                  </Link>
               </div>

               <div className="bg-white rounded-[28px] sm:rounded-[40px] p-5 sm:p-8 border border-slate-100 shadow-sm space-y-6">
                  <div>
                     <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 rounded-full bg-primary animate-ping" />
                        <h2 className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-400">{t('environment_label')}</h2>
                     </div>
                     <div className="flex items-center gap-2">
                        <Zap size={18} className="text-primary fill-primary" />
                        <span className="font-black text-2xl tracking-tighter uppercase">{t('performance_label')}</span>
                     </div>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-[28px] border border-slate-100 flex items-center justify-between">
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{t('active_storefront_label')}</span>
                      <span className="text-[10px] font-black text-green-600 tracking-tight uppercase">{t('public_access_label')}</span>
                  </div>
               </div>
            </div>
          </div>
        </>
      )}
    </motion.div>
  );
};

export default AdminDashboard;
