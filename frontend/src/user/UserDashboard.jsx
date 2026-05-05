import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, User, MapPin, CreditCard, LogOut, ChevronRight, CheckCircle2, Truck, Star, Menu, X, Bell, ExternalLink, Check, Loader2, ArrowRight } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import Logo from '../components/Logo';
import { useCart } from '../context/CartContext';
import API from '../utils/api';
import toast from 'react-hot-toast';
import { useLanguage } from '../context/LanguageContext';

// --- SHARED CONSTANTS & MODALS (Moved to top for scope safety) ---

const TRACKING_STEPS = ['Processing', 'In Transit', 'Delivered'];

const TrackingModal = ({ order, onClose }) => {
  const { t } = useLanguage();
  if (!order) return null;
  const stepIdx = TRACKING_STEPS.indexOf(order.status);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-[3000] bg-dark/60 backdrop-blur-md flex items-center justify-center p-3 sm:p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }}
          className="bg-white w-full max-w-lg rounded-[24px] sm:rounded-[32px] shadow-2xl overflow-hidden"
          onClick={e => e.stopPropagation()}
        >
          <div className="bg-slate-900 px-4 sm:px-8 py-5 sm:py-6 flex items-center justify-between gap-3">
            <div>
              <p className="text-white/50 text-[9px] font-black uppercase tracking-widest mb-1">{t('order_tracking_header')}</p>
              <h3 className="text-white font-black text-lg uppercase tracking-tight">{t('order_id_col')} #{order._id?.slice(-6).toUpperCase()}</h3>
            </div>
            <button onClick={onClose} className="p-2 bg-white/10 rounded-xl hover:bg-white/20"><X size={18} /></button>
          </div>

          <div className="p-4 sm:p-8 space-y-6 sm:space-y-8">
            <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 space-y-2.5">
              <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-3">{t('customer_details_label')}</p>
              <div className="flex justify-between gap-3 text-xs"><span className="font-black text-slate-400 uppercase">{t('customer_col')}</span><span className="font-black text-slate-900 text-right break-words">{order.user?.name || localStorage.getItem('user_name') || '-'}</span></div>
              <div className="flex justify-between gap-3 text-xs"><span className="font-black text-slate-400 uppercase">{t('primary_email_label')}</span><span className="font-black text-slate-900 text-right break-all">{order.user?.email || localStorage.getItem('user_email') || '-'}</span></div>
              <div className="flex justify-between gap-3 text-xs"><span className="font-black text-slate-400 uppercase">{t('phone_label')}</span><span className="font-black text-slate-900 text-right">{order.shippingAddress?.phone || '-'}</span></div>
              <div className="flex justify-between gap-3 text-xs"><span className="font-black text-slate-400 uppercase">{t('address_label')}</span><span className="font-black text-slate-900 text-right max-w-[65%] break-words">{order.shippingAddress?.street}, {order.shippingAddress?.city} — {order.shippingAddress?.zip}</span></div>
            </div>

            <div>
              <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-4">{t('shipment_status_label')}</p>
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-100"></div>
                {TRACKING_STEPS.map((step, i) => {
                  const done = i <= stepIdx;
                  const active = i === stepIdx;
                  return (
                    <div key={step} className="flex items-center gap-4 mb-5 relative">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center z-10 flex-shrink-0 border-2 transition-all ${done ? 'bg-primary border-primary' : 'bg-white border-slate-200'}`}>
                        {done ? <Check size={14} className="text-white" strokeWidth={3} /> : <span className="w-2 h-2 rounded-full bg-slate-200"></span>}
                      </div>
                      <div>
                        <p className={`text-xs font-black uppercase tracking-widest ${active ? 'text-primary' : done ? 'text-slate-700' : 'text-slate-300'}`}>{(t(`order_filter_${step.toLowerCase().replace(' ', '')}`) || step)}</p>
                        {active && <p className="text-[9px] text-slate-400 font-bold mt-0.5">{t('current_status_label')}</p>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-between items-center bg-primary/5 border border-primary/20 rounded-2xl px-5 py-4">
              <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">{t('payment_method_label')}</span>
              <span className="font-black text-slate-900 text-xs">{order.paymentMethod}</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const ReceiptModal = ({ order, onClose }) => {
  const { t } = useLanguage();
  if (!order) return null;
  const subtotal = (order.orderItems || []).reduce((acc, i) => acc + (i.price * i.qty), 0);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-[3000] bg-dark/70 backdrop-blur-md flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }}
          className="bg-white w-full max-w-md rounded-[32px] shadow-2xl overflow-hidden"
          onClick={e => e.stopPropagation()}
        >
          <div className="bg-gradient-to-r from-slate-900 to-primary px-8 py-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-white/60 text-[9px] font-black uppercase tracking-widest">{t('official_receipt_label')}</p>
                <h3 className="font-black text-xl uppercase tracking-tight">OXIDUR®</h3>
              </div>
              <button onClick={onClose} className="p-2 bg-white/10 rounded-xl hover:bg-white/20"><X size={18} /></button>
            </div>
            <div className="flex justify-between text-[9px] font-black uppercase tracking-wider opacity-60">
              <span>{t('order_id_col')} #{order._id?.slice(-6).toUpperCase()}</span>
              <span>{new Date(order.createdAt).toLocaleDateString()}</span>
            </div>
          </div>

          <div className="p-8 space-y-6">
            <div>
              <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-3">{t('bill_to_label')}</p>
              <div className="space-y-1">
                <p className="font-black text-slate-900 text-sm">{order.user?.name || localStorage.getItem('user_name')}</p>
                <p className="text-slate-500 font-bold text-xs">{order.user?.email || localStorage.getItem('user_email')}</p>
                <p className="text-slate-500 font-bold text-xs">{order.shippingAddress?.phone && `📞 ${order.shippingAddress.phone}`}</p>
                <p className="text-slate-500 font-bold text-xs">{order.shippingAddress?.street}, {order.shippingAddress?.city} {order.shippingAddress?.zip}</p>
              </div>
            </div>

            <div>
              <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-3">{t('items_ordered_label')}</p>
              <div className="space-y-3">
                {(order.orderItems || []).map((item, i) => (
                  <div key={i} className="flex items-center justify-between gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 overflow-hidden flex items-center justify-center flex-shrink-0">
                      <img src={item.image || '/assets/official-bucket.png'} alt="" className="w-8 h-8 object-contain" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-black text-slate-900 text-xs truncate uppercase">{item.name}</p>
                      <p className="text-slate-400 text-[9px] font-bold">{t('qty_col')}: {item.qty} × ${item.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs"><span className="font-bold text-slate-400 uppercase">{t('subtotal_label')}</span><span className="font-black text-slate-700">${subtotal.toLocaleString()}</span></div>
              <div className="flex justify-between text-xs"><span className="font-bold text-slate-400 uppercase">{t('shipping_label')}</span><span className="font-black text-green-600">{t('free_shipping_label_cap')}</span></div>
              <div className="flex justify-between text-xs"><span className="font-bold text-slate-400 uppercase">{t('taxes_col') || 'Tax'}</span><span className="font-black text-slate-700">$0</span></div>
              <div className="flex justify-between items-center pt-3 border-t border-slate-100">
                <span className="font-black text-slate-900 uppercase tracking-widest text-sm">{t('total_label')}</span>
                <span className="font-black text-primary text-xl">${(order.totalPrice || 0).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-xs pt-1"><span className="font-bold text-slate-400 uppercase">{t('payment_label')}</span><span className="font-black text-slate-700">{order.paymentMethod}</span></div>
              <div className="flex justify-between text-xs"><span className="font-bold text-slate-400 uppercase">{t('status_col')}</span><span className={`font-black uppercase ${order.status === 'Delivered' ? 'text-green-600' : 'text-primary'}`}>{(t(`order_filter_${order.status.toLowerCase().replace(' ', '')}`) || order.status)}</span></div>
            </div>

            <p className="text-center text-[9px] text-slate-300 font-black uppercase tracking-widest">{t('thank_you_choosing_label') || 'Thank you for choosing OXIDUR®'} • oxidur.com</p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const AddressModal = ({ isOpen, onClose, onSave, editing }) => {
  const { t } = useLanguage();
  return (
  <AnimatePresence>
    {isOpen && (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[3000] bg-dark/60 backdrop-blur-md flex items-center justify-center p-6">
        <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} className="bg-white w-full max-w-lg rounded-[28px] sm:rounded-[40px] shadow-2xl overflow-hidden p-5 sm:p-8 lg:p-12">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-2xl font-black text-dark tracking-tight uppercase">{editing ? t('edit_info_btn') : t('add_new_btn')}</h3>
            <button onClick={onClose} className="p-3 bg-gray-50 rounded-2xl text-gray-400 hover:text-dark"><X size={20} /></button>
          </div>
          <form onSubmit={onSave} className="space-y-6">
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                   <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">{t('label_field') || 'Label'}</label>
                   <input type="text" placeholder="Home..." className="w-full h-14 px-6 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-bold outline-none focus:border-primary" />
                </div>
                <div className="space-y-2">
                   <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Receiver</label>
                   <input type="text" placeholder="Full name" className="w-full h-14 px-6 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-bold outline-none focus:border-primary" />
                </div>
             </div>
             <div className="space-y-2">
                <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Street Address</label>
                <input type="text" placeholder="Street and number" className="w-full h-14 px-6 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-bold outline-none focus:border-primary" />
             </div>
             <button type="submit" className="w-full py-5 bg-dark text-white rounded-2xl font-black uppercase tracking-widest shadow-xl">Confirm Address</button>
          </form>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
  );
};

const PaymentModal = ({ isOpen, onClose, onSave }) => {
  const { t } = useLanguage();
  return (
  <AnimatePresence>
    {isOpen && (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[3000] bg-dark/60 backdrop-blur-md flex items-center justify-center p-6">
        <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} className="bg-white w-full max-w-lg rounded-[28px] sm:rounded-[40px] shadow-2xl overflow-hidden p-5 sm:p-8 lg:p-12">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-2xl font-black text-dark tracking-tight uppercase">New Card</h3>
            <button onClick={onClose} className="p-3 bg-gray-50 rounded-2xl text-gray-400 hover:text-dark"><X size={20} /></button>
          </div>
          <form onSubmit={onSave} className="space-y-6">
             <div className="space-y-2">
                <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Card Number</label>
                <input type="text" placeholder="•••• •••• •••• ••••" className="w-full h-14 px-6 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-bold outline-none focus:border-primary" />
             </div>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <input type="text" placeholder="MM/YY" className="h-14 px-6 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-bold outline-none focus:border-primary" />
                <input type="text" placeholder="CVV" className="h-14 px-6 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-bold outline-none focus:border-primary" />
             </div>
             <button type="submit" className="w-full py-5 bg-primary text-white rounded-2xl font-black uppercase tracking-widest shadow-xl">Save Card</button>
          </form>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
  );
};

const PasswordModal = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.newPassword !== formData.confirmPassword) {
      return toast.error('Passwords do not match');
    }
    if (formData.newPassword.length < 6) {
      return toast.error('New password must be at least 6 characters');
    }

    try {
      setLoading(true);
      await API.put('/auth/change-password', {
        oldPassword: formData.oldPassword,
        newPassword: formData.newPassword
      });
      toast.success('Password updated successfully!');
      onClose();
      setFormData({ oldPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[4000] bg-dark/60 backdrop-blur-md flex items-center justify-center p-6">
          <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} className="bg-white w-full max-w-sm rounded-[40px] shadow-2xl overflow-hidden p-8 lg:p-10">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="text-xl font-black text-dark tracking-tight uppercase">Change Password</h3>
                <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-1">Update your security</p>
              </div>
              <button onClick={onClose} className="p-3 bg-gray-50 rounded-2xl text-gray-400 hover:text-dark"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
               <div className="space-y-1.5">
                  <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Current Password</label>
                  <input required type="password" value={formData.oldPassword} onChange={e => setFormData({...formData, oldPassword: e.target.value})} className="w-full h-12 px-5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold outline-none focus:border-primary" />
               </div>
               <div className="space-y-1.5">
                  <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">New Password</label>
                  <input required type="password" value={formData.newPassword} onChange={e => setFormData({...formData, newPassword: e.target.value})} className="w-full h-12 px-5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold outline-none focus:border-primary" />
               </div>
               <div className="space-y-1.5">
                  <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Confirm New Password</label>
                  <input required type="password" value={formData.confirmPassword} onChange={e => setFormData({...formData, confirmPassword: e.target.value})} className="w-full h-12 px-5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold outline-none focus:border-primary" />
               </div>
               <button disabled={loading} type="submit" className="w-full py-4 bg-primary text-white rounded-xl font-black uppercase tracking-widest shadow-lg shadow-primary/20 active:scale-95 transition-all mt-4">
                 {loading ? 'Processing...' : 'Update Password'}
               </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// --- MAIN COMPONENT ---

export default function UserDashboard() {
  const { t } = useLanguage();
  const { addToCart } = useCart();
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState([]);
  
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [addressToEdit, setAddressToEdit] = useState(null);
  const [isPassModalOpen, setIsPassModalOpen] = useState(false);

  const [trackingOrder, setTrackingOrder] = useState(null);
  const [receiptOrder, setReceiptOrder] = useState(null);

  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const notifRef = useRef(null);
  const profileRef = useRef(null);
  const navigate = useNavigate();

  const userName = localStorage.getItem('user_name') || 'User';
  const userInitials = userName.split(' ').map(n => n[0]).join('').toUpperCase();

  useEffect(() => {
    const fetchUserOrders = async () => {
      try {
        setLoading(true);
        const { data } = await API.get('/orders/myorders');
        setOrders(data);
      } catch (err) {
        console.error('Error fetching orders:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchUserOrders();
  }, []);

  const handleTrackPackage = (order) => {
    setTrackingOrder(order);
  };

  const handleBuyAgain = (item) => {
    addToCart({
      id: item.product || item._id || item.id,
      productId: item.product || item._id || item.id,
      title: item.name,
      name: item.name,
      price: item.price,
      quantity: 1,
      image: item.image || '/assets/official-bucket.png'
    });
    toast.success(`${item.name} ${t('product_page_add_to_cart_success') || 'added to cart!'}`);
    navigate('/shop');
  };

  const openAddressModal = (address = null) => {
    setAddressToEdit(address);
    setIsAddressModalOpen(true);
  };

  const handleSaveAddress = (e) => {
    e.preventDefault();
    setIsAddressModalOpen(false);
    toast.success(addressToEdit ? (t('address_updated_msg') || 'Address updated!') : (t('address_added_msg') || 'New address added!'));
  };

  const handleSaveCard = (e) => {
    e.preventDefault();
    setIsCardModalOpen(false);
    toast.success('New payment method saved!');
  };

  const tabs = [
    { id: 'overview', label: t('overview_tab') || t('dashboard') || 'Overview', icon: Star },
    { id: 'orders', label: t('my_orders_tab') || t('my_orders') || 'My Orders', icon: Package },
    { id: 'addresses', label: t('shipping_address_tab') || 'Addresses', icon: MapPin },
    { id: 'payments', label: t('payments_tab') || t('payments') || 'Payments', icon: CreditCard },
  ];

  const recentOrder = orders[0];
  const notifications = [
    { id: 1, text: t('orders_notif_new'), time: `2 ${t('ago_label') || 'AGO'}` },
    { id: 2, text: t('welcome_back_msg') || 'Welcome to OXIDUR Premium!', time: `1 ${t('ago_label') || 'AGO'}` }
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
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user_auth');
    localStorage.removeItem('user_token');
    localStorage.removeItem('user_name');
    localStorage.removeItem('user_email');
    navigate('/user/login');
  };

  const handleTabClick = (id) => {
    setActiveTab(id);
    setMobileSidebarOpen(false);
  };

  const SidebarItemComponent = ({ item, onClick }) => {
    const isActive = activeTab === item.id;
    return (
      <button
        onClick={() => onClick(item.id)}
        className={`flex w-full items-center gap-3 px-4 py-3 rounded-xl transition-all text-[11px] font-black uppercase tracking-widest border ${
          isActive
            ? 'bg-primary border-primary/20 text-white shadow-lg shadow-primary/20'
            : 'text-slate-400 border-transparent hover:bg-white/5 hover:text-white'
        }`}
      >
        <item.icon size={16} /> <span>{item.label}</span>
      </button>
    );
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'processing': return 'bg-orange-100 text-orange-600 border-orange-200';
      case 'shipped': return 'bg-blue-100 text-blue-600 border-blue-200';
      case 'delivered': return 'bg-green-100 text-green-600 border-green-200';
      case 'cancelled': return 'bg-red-100 text-red-600 border-red-200';
      default: return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans text-slate-900">

      {/* ─── DESKTOP SIDEBAR ─── */}
      <aside className="hidden lg:flex flex-col w-64 bg-[#111] text-white h-full border-r border-white/5 flex-shrink-0">
        <div className="p-6 border-b border-white/5">
          <Logo textColor="text-white" subtext="Client" />
        </div>
        
        {/* User Profile Info mini */}
        <div className="p-4 border-b border-white/5 flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center text-primary font-black text-sm border border-primary/30">
                {userInitials}
            </div>
            <div className="min-w-0 flex-1">
                <h3 className="font-bold text-white text-sm truncate">{userName}</h3>
                <span className="text-[10px] text-white/50 tracking-wide uppercase">{t('standard_member_label') || 'Standard Member'}</span>
            </div>
        </div>

        <nav className="p-4 space-y-1.5 flex-1 overflow-y-auto">
          {tabs.map(item => (
            <SidebarItemComponent key={item.id} item={item} onClick={handleTabClick} />
          ))}
          <div className="pt-4 mt-2 border-t border-white/5">
             <SidebarItemComponent item={{ id: 'profile', label: t('settings') || t('settings_btn') || 'Settings', icon: User }} onClick={handleTabClick} />
          </div>
        </nav>
        <div className="p-4 border-t border-white/5 space-y-2">
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all active:scale-95"
          >
            <ExternalLink size={14} /> {t('view_shop') || 'Back to Shop'}
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest bg-red-500/10 hover:bg-red-500/20 text-red-500 transition-all active:scale-95"
          >
            <LogOut size={14} /> {t('logout')}
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">

        <header className="min-h-[4rem] bg-white border-b border-slate-100 px-3 sm:px-4 md:px-6 py-2 flex items-center justify-between sticky top-0 z-40 shadow-sm gap-2">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2.5 bg-slate-50 rounded-xl text-slate-500 hover:bg-slate-100 active:scale-90 transition-all"
            >
              <Menu size={20} />
            </button>
            <div className="hidden sm:flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-300">
              <span className="cursor-pointer hover:text-slate-500 transition-colors" onClick={() => setActiveTab('overview')}>{t('user_panel_label') || 'USER PANEL'}</span> <ChevronRight size={10} /> <span className="text-primary font-black uppercase">{activeTab === 'overview' ? (t('overview_tab') || 'Overview') : activeTab === 'orders' ? (t('my_orders_tab') || 'My Orders') : activeTab === 'addresses' ? (t('shipping_address_tab') || 'Addresses') : activeTab === 'payments' ? (t('payments_tab') || 'Payments') : (t('settings') || t('settings_btn') || 'Settings')}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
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
                    className="absolute right-0 mt-3 w-[85vw] max-w-72 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-50"
                  >
                    <div className="px-4 py-3 border-b border-slate-50 flex justify-between items-center bg-slate-50">
                      <span className="text-[10px] font-black uppercase text-slate-900 tracking-widest">{t('notifications_title') || 'Notifications'}</span>
                      <span className="text-[9px] font-black bg-red-100 text-red-600 px-2 py-0.5 rounded-full">{notifications.length} {t('new_count_label') || 'NEW'}</span>
                    </div>
                    <div className="max-h-64 overflow-y-auto divide-y divide-slate-50">
                      {notifications.map(n => (
                        <div key={n.id} className="p-4 hover:bg-slate-50 cursor-pointer text-left">
                          <p className="text-[11px] font-bold text-slate-800 leading-snug">{n.text}</p>
                          <p className="text-[9px] font-medium text-slate-400 mt-1 uppercase">{n.time}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="relative" ref={profileRef}>
              <button
                onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}
                className={`flex items-center gap-3 p-1.5 pr-3 rounded-2xl border transition-all ${profileOpen ? 'bg-primary/10 border-primary/20' : 'bg-slate-50 border-transparent'}`}
              >
                <div className="w-8 h-8 bg-slate-800 rounded-xl flex items-center justify-center font-black text-white text-[10px]">{userInitials}</div>
                <div className="hidden sm:block text-left max-w-[100px]">
                  <p className="text-[10px] font-black uppercase text-slate-900 leading-none truncate">{userName}</p>
                  <p className="text-[8px] font-bold text-slate-400 uppercase mt-0.5">{t('user_menu_label') || 'User Menu'}</p>
                </div>
              </button>
              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-3 w-[70vw] max-w-48 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden p-2 space-y-1 z-50"
                  >
                    <button onClick={() => { setActiveTab('profile'); setProfileOpen(false); }} className="flex w-full items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50 text-[11px] font-black text-slate-600 uppercase tracking-widest text-left">
                       <User size={14} /> {t('my_profile_label') || 'My Profile'}
                    </button>
                    <button onClick={() => { setActiveTab('orders'); setProfileOpen(false); }} className="flex w-full items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50 text-[11px] font-black text-slate-600 uppercase tracking-widest text-left">
                       <Package size={14} /> {t('my_orders_tab')}
                    </button>
                    <div className="border-t border-slate-100 my-1" />
                    <button onClick={handleLogout} className="flex items-center gap-3 p-2.5 rounded-lg w-full bg-red-50 text-red-600 text-[11px] font-bold uppercase tracking-widest hover:bg-red-100 transition-colors">
                       <LogOut size={14} /> {t('logout')}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-4xl mx-auto">
            
            {loading ? (
              <div className="h-96 flex flex-col items-center justify-center gap-4">
                 <Loader2 className="animate-spin text-primary" size={40} />
                 <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{t('loading_profile_msg') || 'Loading your profile...'}</p>
              </div>
            ) : (
              <AnimatePresence mode="wait">
                {activeTab === 'overview' && (
                  <motion.div
                    key="overview" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <div className="mb-6">
                      <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mb-1 break-words">{t('welcome_back_msg')}, {userName.split(' ')[0]} 👋</h2>
                      <p className="text-slate-500 font-medium text-sm">{t('account_overview_subtitle') || 'Quick summary of your account activity.'}</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-6">
                      <div className="bg-gradient-to-br from-primary to-[#FF512F] p-5 md:p-6 rounded-[24px] md:rounded-[32px] text-white shadow-xl shadow-primary/20 relative overflow-hidden group">
                         <div className="flex justify-between items-start mb-3 md:mb-4">
                            <Package className="opacity-40" size={20} />
                            <span className="text-[8px] md:text-[9px] font-black uppercase tracking-widest opacity-60">{t('total_orders_stat')}</span>
                         </div>
                         <div className="text-3xl md:text-4xl font-black mb-1">{orders.length}</div>
                         <p className="text-[9px] md:text-[10px] font-bold opacity-80 uppercase tracking-tight">{t('across_history_label')}</p>
                      </div>

                      <div className="bg-white p-5 sm:p-6 rounded-[24px] sm:rounded-[32px] border border-gray-100 shadow-sm relative overflow-hidden group">
                         <div className="flex justify-between items-start mb-4">
                            <MapPin className="text-primary/40" size={24} />
                            <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{t('saved_addresses_stat')}</span>
                         </div>
                         <div className="text-4xl font-black mb-1 text-dark">1</div>
                         <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tight">{t('main_delivery_address_label')}</p>
                      </div>
                    </div>

                    {recentOrder && (
                      <div className="pt-4">
                        <div className="flex items-center justify-between mb-4">
                           <h3 className="font-black text-[11px] text-slate-400 uppercase tracking-widest">{t('latest_order_status_header')}</h3>
                           <button onClick={() => setActiveTab('orders')} className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline flex items-center gap-1">
                             {t('see_all_btn')} <ChevronRight size={12} />
                           </button>
                        </div>

                        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm overflow-hidden">
                           <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-8">
                            <div className="flex items-center gap-3">
                              <span className="text-slate-900 font-black text-lg">{t('order_id_col')} #{recentOrder._id.slice(-6).toUpperCase()}</span>
                              <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${getStatusColor(recentOrder.status)}`}>
                                {(t(`order_filter_${recentOrder.status.toLowerCase().replace(' ', '')}`) || recentOrder.status)}
                              </span>
                            </div>
                            <span className="text-slate-400 font-bold text-[10px] uppercase tracking-widest">{t('placed_on_label')} {new Date(recentOrder.createdAt).toLocaleDateString()}</span>
                          </div>

                          <div className="relative pt-4 pb-2 px-2">
                            <div className="absolute top-1/2 -translate-y-1/2 left-0 w-full h-1 bg-slate-100 rounded-full">
                               <div 
                                 className="h-full bg-primary rounded-full transition-all duration-1000" 
                                 style={{ width: recentOrder.status === 'Processing' ? '33%' : recentOrder.status === 'Shipped' ? '66%' : recentOrder.status === 'Delivered' ? '100%' : '10%' }}
                               />
                            </div>
                            <div className="flex justify-between relative z-10">
                               <div className="flex flex-col items-center gap-2">
                                 <div className={`w-8 h-8 rounded-full flex items-center justify-center border-4 border-white shadow-sm transition-colors ${recentOrder.status !== 'Pending' ? 'bg-primary text-white' : 'bg-slate-200 text-slate-400'}`}><CheckCircle2 size={16} /></div>
                               </div>
                               <div className="flex flex-col items-center gap-2">
                                 <div className={`w-8 h-8 rounded-full flex items-center justify-center border-4 border-white shadow-sm transition-colors ${['Shipped', 'Delivered'].includes(recentOrder.status) ? 'bg-primary text-white' : 'bg-slate-200 text-slate-400'}`}><Truck size={16} /></div>
                               </div>
                               <div className="flex flex-col items-center gap-2">
                                 <div className={`w-8 h-8 rounded-full flex items-center justify-center border-4 border-white shadow-sm transition-colors ${recentOrder.status === 'Delivered' ? 'bg-primary text-white' : 'bg-slate-200 text-slate-400'}`}><Package size={16} /></div>
                               </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}

                {activeTab === 'orders' && (
                  <motion.div
                    key="orders" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mb-6 uppercase">{t('order_history_header')}</h2>
                    
                    {orders.length === 0 ? (
                      <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
                         <Package className="mx-auto text-slate-100 mb-4" size={64} />
                         <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{t('no_orders_yet_msg')}</p>
                         <Link to="/shop" className="mt-4 inline-flex items-center gap-2 text-primary font-black text-xs uppercase hover:underline">{t('start_shopping_btn')} <ArrowRight size={14} /></Link>
                      </div>
                    ) : (
                      orders.map(order => (
                        <div key={order._id} className="bg-white border border-slate-200 rounded-3xl overflow-hidden">
                           <div className="bg-slate-50 border-b border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                             <div>
                               <div className="text-slate-400 text-[9px] font-black uppercase tracking-widest mb-1.5">{t('placed_on_label')}</div>
                               <div className="font-bold text-slate-900 text-sm">{new Date(order.createdAt).toLocaleDateString()}</div>
                             </div>
                             <div>
                               <div className="text-slate-400 text-[9px] font-black uppercase tracking-widest mb-1.5">{t('total_amount_label')}</div>
                               <div className="font-black text-slate-900 text-sm">${(order.totalPrice || 0).toLocaleString()}</div>
                             </div>
                             <div className="sm:text-right">
                               <div className="text-slate-400 text-[9px] font-black uppercase tracking-widest mb-1.5">{t('order_id_label')}</div>
                               <div className="font-black text-primary text-sm uppercase">#{order._id.slice(-6)}</div>
                             </div>
                           </div>
                           
                           <div className="p-6">
                             <div className="flex items-center gap-2 mb-6">
                                <span className={`w-2.5 h-2.5 rounded-full ${order.status === 'Delivered' ? 'bg-emerald-500' : 'bg-primary animate-pulse'}`} />
                                <span className={`font-black uppercase tracking-widest text-[10px] ${order.status === 'Delivered' ? 'text-emerald-600' : 'text-primary'}`}>
                                  {t('status_col')}: {(t(`order_filter_${order.status.toLowerCase().replace(' ', '')}`) || order.status)}
                                </span>
                             </div>
                             
                              <div className="space-y-4 pb-6 border-b border-slate-100">
                                {(order.orderItems || []).map((item, idx) => (
                                  <div key={idx} className="flex items-center gap-4">
                                     <div className="w-16 h-16 bg-slate-50 rounded-xl flex items-center justify-center shrink-0 border border-slate-100 overflow-hidden">
                                       <img src={item.image || '/assets/official-bucket.png'} className="max-w-[80%]" alt="" />
                                     </div>
                                     <div className="flex-1 min-w-0">
                                       <h4 className="font-black text-slate-900 text-sm mb-1 truncate uppercase">{item.name}</h4>
                                       <p className="text-slate-500 font-bold text-[9px] uppercase tracking-wider">{t('qty_col')}: {item.qty} • ${item.price}</p>
                                     </div>
                                     <button
                                       onClick={() => handleBuyAgain(item)}
                                       className="px-3 py-2 bg-slate-50 hover:bg-white border border-transparent hover:border-slate-200 text-slate-500 hover:text-primary rounded-xl transition-all text-[9px] font-black uppercase tracking-widest flex items-center gap-1.5"
                                     >
                                        {t('buy_more_btn') || 'Buy More'} <ArrowRight size={14} />
                                     </button>
                                  </div>
                                ))}
                              </div>

                              <div className="flex flex-col sm:flex-row gap-3 pt-6">
                                <button onClick={() => setTrackingOrder(order)} className="flex-1 lg:flex-none px-8 py-3 bg-slate-900 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-primary transition-all active:scale-95 text-center">
                                  {t('track_package_btn')}
                                </button>
                                <button onClick={() => setReceiptOrder(order)} className="flex-1 lg:flex-none px-6 py-3 border border-slate-200 text-slate-600 rounded-xl font-black text-[10px] uppercase tracking-widest hover:border-slate-900 hover:text-slate-900 transition-all text-center flex items-center justify-center gap-2">
                                  <ExternalLink size={14} /> {t('receipt_btn')}
                                </button>
                              </div>
                           </div>
                        </div>
                      ))
                    )}
                  </motion.div>
                )}

                {activeTab === 'addresses' && (
                  <motion.div
                    key="addresses" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                       <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight uppercase">{t('saved_addresses_stat')}</h2>
                        <button onClick={() => openAddressModal()} className="px-5 py-2.5 bg-primary/10 text-primary rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-primary hover:text-white transition-all shadow-sm">+ {t('add_new_btn') || 'Add New'}</button>
                    </div>

                    <div className="border-2 border-primary rounded-[32px] p-8 bg-primary/5 relative shadow-sm overflow-hidden">
                      <div className="absolute top-6 right-6 bg-primary text-white text-[9px] uppercase font-black px-3 py-1 rounded-full tracking-widest">{t('default_label') || 'Default'}</div>
                      <div className="flex items-center gap-3 mb-6">
                         <div className="p-3 bg-white rounded-2xl shadow-sm"><MapPin size={24} className="text-primary" /></div>
                         <h3 className="font-black text-slate-900 text-xl uppercase tracking-tight">{t('main_address_label') || 'Main Address'}</h3>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        <div>
                          <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">{t('customer_details_label')}</p>
                          <p className="font-bold text-slate-900 text-sm mb-1">{userName}</p>
                          <p className="text-slate-500 font-bold text-xs">{localStorage.getItem('user_email')}</p>
                          <p className="text-slate-500 font-bold text-xs">+54 9 11 1234 5678</p>
                        </div>
                        <div>
                          <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">{t('address_label')}</p>
                          <p className="font-bold text-slate-900 text-sm">Av. Libertador 1234, 5to A</p>
                          <p className="text-slate-500 font-bold text-xs">CABA, Buenos Aires - 1425</p>
                        </div>
                      </div>

                      <div className="flex gap-4 mt-8 pt-6 border-t border-primary/10">
                         <button onClick={() => openAddressModal({id:1})} className="text-[10px] font-black uppercase tracking-widest text-primary hover:underline">{t('edit_info_btn')}</button>
                         <button className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-red-500">{t('remove_btn') || 'Remove'}</button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'payments' && (
                  <motion.div
                    key="payments" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                       <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight uppercase">{t('payments_tab')}</h2>
                       <button onClick={() => setIsCardModalOpen(true)} className="px-5 py-2.5 bg-primary/10 text-primary rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-primary hover:text-white transition-all shadow-sm">+ {t('add_new_btn') || 'Add New'}</button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-[32px] text-white shadow-xl relative overflow-hidden group">
                          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-110" />
                          <div className="flex justify-between items-start mb-12">
                             <CreditCard size={32} className="text-primary" />
                             <span className="text-[10px] font-black uppercase tracking-widest opacity-40">Visa Premium</span>
                          </div>
                          <div className="space-y-4">
                             <p className="text-lg font-bold tracking-[0.2em]">•••• •••• •••• 4242</p>
                             <div className="flex justify-between items-end">
                                <div>
                                   <p className="text-[8px] uppercase tracking-widest opacity-40 mb-1">{t('card_holder_label') || 'Card Holder'}</p>
                                   <p className="text-[11px] font-black uppercase">{userName}</p>
                                </div>
                                <div className="text-right">
                                   <p className="text-[8px] uppercase tracking-widest opacity-40 mb-1">{t('expires_label') || 'Expires'}</p>
                                   <p className="text-[11px] font-black">12/26</p>
                                </div>
                             </div>
                          </div>
                       </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'profile' && (
                  <motion.div
                    key="profile" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                    className="space-y-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight uppercase">{t('settings') || t('settings_btn') || 'Settings'}</h2>

                    <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden">
                      <div className="p-8 space-y-8">
                        <div>
                          <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 mb-6 pb-2 border-b border-slate-50">{t('personal_info_label') || 'Personal Information'}</h3>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="space-y-2">
                               <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">{t('full_name_label')}</label>
                               <input type="text" defaultValue={userName} className="w-full h-12 px-5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold outline-none focus:border-primary" />
                            </div>
                            <div className="space-y-2">
                               <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">{t('primary_email_label')}</label>
                               <input type="email" defaultValue={localStorage.getItem('user_email')} className="w-full h-12 px-5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold outline-none focus:border-primary" />
                            </div>
                          </div>
                        </div>

                        <div>
                          <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 mb-6 pb-2 border-b border-slate-50">{t('account_security_header') || 'Account Security'}</h3>
                          <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">{t('settings_security_label') || 'Security'}</span>
                          <button 
                            onClick={() => setIsPassModalOpen(true)}
                            className="text-[11px] font-black text-primary uppercase tracking-widest block hover:underline"
                          >
                            {t('change_password_btn')}
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            )}

            <PasswordModal 
               isOpen={isPassModalOpen} 
               onClose={() => setIsPassModalOpen(false)} 
             />
          </div>
        </div>

        <AddressModal isOpen={isAddressModalOpen} onClose={() => setIsAddressModalOpen(false)} onSave={handleSaveAddress} editing={addressToEdit} />
        <PaymentModal isOpen={isCardModalOpen} onClose={() => setIsCardModalOpen(false)} onSave={handleSaveCard} />
        <TrackingModal order={trackingOrder} onClose={() => setTrackingOrder(null)} />
        <ReceiptModal order={receiptOrder} onClose={() => setReceiptOrder(null)} />
      </main>

      <AnimatePresence>
        {mobileSidebarOpen && (
          <div className="fixed inset-0 z-[300] lg:hidden">
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setMobileSidebarOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute top-0 left-0 w-[85vw] max-w-[320px] h-full bg-[#111] text-white flex flex-col shadow-2xl"
            >
              <div className="p-6 border-b border-white/5 flex items-center justify-between flex-shrink-0">
                <Logo textColor="text-white" subtext="Client" />
                <button
                  onClick={() => setMobileSidebarOpen(false)}
                  className="p-2.5 bg-white/10 text-white rounded-xl hover:bg-white/20 active:scale-90 transition-all"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-4 border-b border-white/5 flex items-center gap-3 bg-black/40">
                  <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center text-primary font-black text-sm border border-primary/30">
                      {userInitials}
                  </div>
                  <div className="min-w-0">
                      <h3 className="font-bold text-white text-sm truncate">{userName}</h3>
                      <span className="text-[10px] text-white/50 tracking-wide uppercase">{t('standard_member_label') || 'Standard Member'}</span>
                  </div>
              </div>

              <nav className="flex-1 overflow-y-auto p-4 space-y-2">
                {tabs.map(item => (
                  <SidebarItemComponent key={item.id} item={item} onClick={handleTabClick} />
                ))}
                <div className="pt-4 mt-2 border-t border-white/5">
                   <SidebarItemComponent item={{ id: 'profile', label: t('settings') || t('settings_btn') || 'Settings', icon: User }} onClick={handleTabClick} />
                </div>
              </nav>

              <div className="p-6 space-y-3 mt-auto border-t border-white/5 bg-black/20">
                 <Link 
                   to="/" onClick={() => setMobileSidebarOpen(false)}
                   className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-white/5 text-white/70 rounded-2xl font-black text-[11px] uppercase tracking-widest hover:bg-white/10 hover:text-white transition-all text-center"
                 >
                   <ExternalLink size={16} /> {t('back_to_shop_btn') || 'Back to Shop'}
                 </Link>
                 <button onClick={() => { setMobileSidebarOpen(false); handleLogout(); }} className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-red-500/10 text-red-400 rounded-2xl font-black text-[11px] uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all text-center">
                   <LogOut size={16} /> {t('logout')}
                 </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
