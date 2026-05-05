import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clock,
  Truck,
  Check,
  X,
  Download,
  Calendar,
  Search,
  MapPin,
  Eye,
  ChevronRight,
  Loader2,
  Phone
} from 'lucide-react';
import API from '../utils/api';
import toast from 'react-hot-toast';
import { useLanguage } from '../context/LanguageContext';

const STATUS_CFG = (t) => ({
  'Pending':   { label: t('order_filter_pending'), color: 'bg-amber-100 text-amber-700 border-amber-200', icon: <Clock size={10} /> },
  'In Transit':  { label: t('order_filter_transit'), color: 'bg-blue-100 text-blue-700 border-blue-200',   icon: <Truck size={10} /> },
  'Delivered': { label: t('order_filter_delivered'), color: 'bg-green-100 text-green-700 border-green-200', icon: <Check size={10} /> },
  'Cancelled': { label: t('order_filter_cancelled'), color: 'bg-red-100 text-red-600 border-red-200',       icon: <X size={10} /> },
});

const FILTERS = ['All', 'Pending', 'In Transit', 'Delivered', 'Cancelled'];

/* ── Order Detail Modal ── */
const OrderDetailModal = ({ order, onClose, onStatusChange }) => {
  const { t } = useLanguage();
  if (!order) return null;
  const cfg = STATUS_CFG(t)[order.status] || {};
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[80] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-black text-dark uppercase tracking-tight">{t('order_details_title')}</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400"><X size={16} /></button>
        </div>
        
        <div className="bg-gray-50 rounded-xl p-4 mb-4">
           <div className="flex justify-between items-center text-[10px] text-gray-400 uppercase font-black mb-1">
              <span>{t('order_id_col')}</span>
              <span>{t('date_col')}</span>
           </div>
           <div className="flex justify-between items-center font-black text-dark text-xs uppercase">
              <span className="truncate max-w-[150px]">{order._id}</span>
              <span>{new Date(order.createdAt).toLocaleDateString()}</span>
           </div>
        </div>

        <div className="space-y-3 text-xs mb-6">
          {[
            [t('customer_col'), order.user?.name || order.customerName || 'Guest'],
            ['Email', order.user?.email || order.customerEmail || '-'],
            [t('phone_label') || 'Phone', order.shippingAddress?.phone || order.user?.phone || order.customerPhone || '-'],
            [t('address_label') || 'Address', `${order.shippingAddress?.street || order.shippingAddress?.address || ''}, ${order.shippingAddress?.city || ''}`.replace(/^, |^,$/, '').trim()],
            [t('payment_label') || 'Payment', order.paymentMethod],
            [t('total_amount_label') || 'Total Amount', `$${order.totalPrice?.toLocaleString()}`],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between items-start py-2 border-b border-gray-50 last:border-0">
              <span className="font-black text-gray-400 uppercase tracking-widest text-[9px] pt-0.5">{k}</span>
              <span className="font-black text-dark text-right max-w-[200px]">{v}</span>
            </div>
          ))}
          <div className="flex justify-between items-center py-2">
            <span className="font-black text-gray-400 uppercase tracking-widest text-[9px]">{t('current_status_label') || 'Current Status'}</span>
            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[9px] font-black uppercase border ${cfg.color}`}>
              {cfg.icon}{cfg.label}
            </span>
          </div>
        </div>

        {/* Change Status */}
         <div className="mt-4 pt-4 border-t border-gray-100">
          <p className="text-[9px] font-black uppercase tracking-widest text-gray-400 mb-3">{t('update_status_label')}</p>
          <div className="grid grid-cols-2 gap-2">
            {Object.keys(STATUS_CFG(t)).map(s => (
              <button
                key={s}
                onClick={async () => { 
                  await onStatusChange(order._id, s); 
                  onClose(); 
                }}
                className={`px-3 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest border transition-all flex items-center justify-center gap-2 ${
                  order.status === s ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20' : 'bg-white text-gray-500 border-gray-100 hover:border-primary/50'
                }`}
              >
                {STATUS_CFG(t)[s].icon}
                {STATUS_CFG(t)[s].label}
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

/* ── Main Component ── */
const AdminOrders = () => {
  const { t } = useLanguage();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const PER_PAGE = 8;

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await API.get('/orders');
      setOrders(res.data);
    } catch (err) {
      toast.error(t('failed_load_orders'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const changeStatus = async (id, status) => {
    try {
      await API.put(`/orders/${id}/status`, { status });
      setOrders(prev => prev.map(o => o._id === id ? { ...o, status } : o));
      toast.success(t('status_updated_success'));
    } catch (err) {
      toast.error(t('status_update_failed'));
    }
  };

  const exportCSV = () => {
    const headers = [t('order_id_col'), t('customer_col'), t('total_label'), t('status_col'), t('date_col'), t('payment_label')];
    const rows = orders.map(o => [o._id, o.user?.name || o.customerName || 'Guest', o.totalPrice, o.status, new Date(o.createdAt).toLocaleDateString(), o.paymentMethod]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'oxidur_orders.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  const filtered = orders.filter(o => {
    const matchFilter = activeFilter === 'All' || o.status === activeFilter;
    const q = searchTerm.toLowerCase();
    const matchSearch = !q || o._id.toLowerCase().includes(q) || (o.user?.name || o.customerName || '').toLowerCase().includes(q);
    return matchFilter && matchSearch;
  });

  const totalPages = Math.ceil(filtered.length / PER_PAGE) || 1;
  const paginated = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 font-sans pb-6">

      <AnimatePresence>
        {selectedOrderId && (
          <OrderDetailModal
            order={orders.find(o => o._id === selectedOrderId)}
            onClose={() => setSelectedOrderId(null)}
            onStatusChange={changeStatus}
          />
        )}
      </AnimatePresence>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-black text-dark tracking-tighter uppercase leading-none">
            {t('order_management')?.split(' ')[0]} <span className="text-primary">{t('order_management')?.split(' ').slice(1).join(' ')}</span>
          </h1>
          <p className="text-gray-400 text-xs mt-1 font-bold">{t('live_tracking_orders')}</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={exportCSV} className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-xl text-[10px] font-black uppercase tracking-widest text-dark hover:border-primary transition-all">
            <Download size={14} className="text-gray-400" /> {t('export_csv')}
          </button>
        </div>
      </div>

      <div className="bg-white px-4 py-3 rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-3 items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
            <input
              type="text" placeholder={t('search_placeholder')}
              className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-transparent rounded-xl text-xs font-bold outline-none focus:border-primary"
              value={searchTerm} onChange={e => { setSearchTerm(e.target.value); setCurrentPage(1); }}
            />
          </div>
          <div className="bg-gray-100 p-1 rounded-xl flex items-center gap-0.5 overflow-x-auto no-scrollbar">
            {FILTERS.map(f => (
              <button
                key={f} onClick={() => { setActiveFilter(f); setCurrentPage(1); }}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeFilter === f ? 'bg-white text-primary shadow-sm border border-gray-200' : 'text-gray-400 hover:text-dark'}`}
              >{f === 'All' ? t('order_filter_all') : STATUS_CFG(t)[f]?.label || f}</button>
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
          <table className="w-full min-w-[720px]">
            <thead>
              <tr className="border-b border-gray-50 bg-gray-50/80">
                {[t('order_id_col'), t('customer_col'), t('date_col'), t('amount_col'), t('status_col'), t('actions_col')].map((h, i) => (
                  <th key={h} className={`px-4 py-3 text-[9px] font-black text-gray-400 uppercase tracking-widest ${i === 5 ? 'text-right' : 'text-left'}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {paginated.length === 0 ? (
                <tr><td colSpan={6} className="px-4 py-10 text-center text-[10px] font-black text-gray-300 uppercase">{loading ? t('loading') : t('no_orders_found')}</td></tr>
              ) : paginated.map(order => {
                const cfg = STATUS_CFG(t)[order.status] || { color: 'bg-gray-100 text-gray-600', label: order.status };
                return (
                  <tr key={order._id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 py-3">
                       <span className="font-black text-dark text-xs tracking-tighter uppercase truncate max-w-[100px] block">{order._id}</span>
                       <span className="text-[9px] font-black text-primary uppercase opacity-70">{order.paymentMethod}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center font-black text-slate-400 text-[10px]">
                          {(order.user?.name || order.customerName || 'G').split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-black text-dark text-[10px] uppercase">{order.user?.name || order.customerName || t('guest_label')}</p>
                          <div className="flex flex-col gap-0.5 mt-1">
                            <div className="flex items-center gap-1">
                              <MapPin size={8} className="text-primary opacity-50" />
                              <span className="text-[9px] font-bold text-gray-400">{order.shippingAddress?.city}</span>
                            </div>
                            {order.shippingAddress?.phone && (
                              <div className="flex items-center gap-1">
                                <Phone size={8} className="text-primary opacity-50" />
                                <span className="text-[9px] font-bold text-gray-400 font-mono">{order.shippingAddress.phone}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                       <span className="text-[10px] font-black text-dark block leading-none">{new Date(order.createdAt).toLocaleDateString()}</span>
                       <span className="text-[9px] font-bold text-gray-400 mt-1 block">{order.orderItems?.length} {t('items_label')}</span>
                    </td>
                    <td className="px-4 py-3 font-black text-dark text-sm tracking-tighter">${(order.totalPrice || 0).toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[9px] font-black uppercase border ${cfg.color}`}>
                        {cfg.icon}{cfg.label}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button onClick={() => setSelectedOrderId(order._id)} className="p-2 bg-slate-100 text-slate-400 hover:bg-primary/10 hover:text-primary rounded-lg transition-all"><Eye size={14} /></button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="px-5 py-3 border-t border-gray-50 bg-gray-50/30 flex flex-col sm:flex-row items-center justify-between gap-3">
           <div className="flex items-center gap-6">
              <div className="flex flex-col"><span className="text-[9px] font-black text-gray-400 uppercase">{t('total_volume_label')}</span><span className="font-black text-dark text-sm">{filtered.length} {t('orders')}</span></div>
              <div className="flex flex-col"><span className="text-[9px] font-black text-gray-400 uppercase">{t('grand_total_label')}</span><span className="font-black text-primary text-sm">${filtered.reduce((acc, o) => acc + o.totalPrice, 0).toLocaleString()}</span></div>
           </div>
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
    </motion.div>
  );
};

export default AdminOrders;
