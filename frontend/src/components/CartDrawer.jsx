import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, Trash2, Plus, Minus, ArrowRight, AlertCircle, ShoppingBag, Zap, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import Logo from './Logo';
import { useLanguage } from '../context/LanguageContext';

const CartItemImage = ({ src, title }) => {
  const [hasError, setHasError] = useState(!src || src === 'undefined');
  
  // Resolve Image Path: If it's an uploaded file from backend, prepend backend URL.
  // Otherwise, it might be a frontend public asset (e.g., /images/paint1.png) or external URL.
  let finalSrc = src;
  if (src && (src.startsWith('uploads') || src.startsWith('/uploads'))) {
    finalSrc = `http://localhost:5000/${src.replace(/^\//, '')}`;
  }

  if (hasError || !finalSrc) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-[0.8rem]">
         <ShoppingBag size={24} className="text-gray-300" />
      </div>
    );
  }

  return (
    <img 
      src={finalSrc} 
      alt={title} 
      className="w-full h-full object-cover rounded-[0.8rem] flex-shrink-0" 
      onError={() => setHasError(true)} 
    />
  );
};

const CartDrawer = () => {
  const { t } = useLanguage();
  const { cartItems, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[500]" />

          <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 350 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-[501] shadow-[0_0_100px_rgba(0,0,0,0.2)] flex flex-col border-l border-gray-100">

            {/* Header */}
            <div className="p-6 md:p-8 flex items-center justify-between bg-white/80 backdrop-blur-xl sticky top-0 z-20 border-b border-gray-50">
              <div className="flex items-center gap-4">
                <motion.div whileHover={{ rotate: 10, scale: 1.1 }} className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary/30">
                  <ShoppingBag size={22} />
                </motion.div>
                <div className="flex flex-col">
                  <span className="font-black text-dark text-xl uppercase tracking-tighter leading-none mb-1">{t('cart_title')}</span>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{cartItems.length} {cartItems.length === 1 ? t('item_label') : t('items_label')}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {cartItems.length > 0 && (
                  <button onClick={() => { if(window.confirm(t('empty_cart_confirm'))) clearCart(); }}
                    className="p-3 text-gray-400 hover:text-red-500 transition-colors" title={t('empty_cart_title')}>
                    <Trash2 size={18} />
                  </button>
                )}
                <button onClick={() => setIsCartOpen(false)} className="p-3 bg-gray-100 rounded-2xl hover:bg-red-50 hover:text-red-500 transition-all active:scale-90">
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 min-h-0 overflow-y-auto">
              <div className="p-6 md:p-8 pb-32 md:pb-40 space-y-3 min-h-full relative overflow-visible">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-10 opacity-40 select-none my-auto">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-24 h-24 bg-gray-100 rounded-[44px] flex items-center justify-center mb-6 shadow-inner">
                      <ShoppingBag size={48} className="text-gray-300" />
                    </motion.div>
                    <h3 className="font-black text-dark text-xl uppercase tracking-tighter">{t('cart_empty_title')}</h3>
                    <p className="text-[10px] font-bold mt-2 uppercase tracking-widest text-gray-400">{t('cart_empty_desc')}</p>
                    <button onClick={() => setIsCartOpen(false)} className="mt-8 py-4 px-10 border-2 border-dark text-dark font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-dark hover:text-white transition-all active:scale-95">
                      {t('view_products_btn')}
                    </button>
                  </div>
                ) : (
                  <AnimatePresence>
                    {cartItems.map((item, idx) => (
                      <motion.div layout initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ delay: idx * 0.1 }} key={item.id}
                        className="group flex gap-3 md:gap-4 bg-white p-3 md:p-4 rounded-[1.5rem] md:rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 relative flex-shrink-0">
                        <div className="w-20 h-20 md:w-24 md:h-24 min-w-[5rem] md:min-w-[6rem] bg-gray-50 rounded-[1rem] overflow-hidden flex-shrink-0 border border-gray-100 group-hover:border-primary/20 transition-colors flex items-center justify-center relative">
                          <CartItemImage src={item.image} title={item.title} />
                        </div>
                        <div className="flex-1 flex flex-col justify-between py-0.5">
                          <div>
                            <div className="flex justify-between items-start">
                              <div className="pr-2">
                                <h4 className="font-black text-dark text-[12px] md:text-sm leading-[1.1] uppercase tracking-tight mb-1">{item.title}</h4>
                                <p className="text-[9px] font-black text-primary uppercase tracking-[0.2em] opacity-60">{item.variant} {item.color ? `· ${item.color}` : ''}</p>
                              </div>
                              <button onClick={() => removeFromCart(item.id)} className="text-gray-300 hover:text-red-500 p-1.5 rounded-xl hover:bg-red-50 transition-all opacity-0 group-hover:opacity-100">
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </div>
                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center bg-gray-50 p-1 rounded-xl border border-gray-100">
                              <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))} className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center hover:bg-primary hover:text-white transition-all font-black"><Minus size={14} /></button>
                              <span className="w-10 text-center font-black text-dark text-xs">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-7 h-7 md:w-8 md:h-8 rounded-[0.4rem] bg-white shadow-sm flex items-center justify-center hover:bg-primary hover:text-white transition-all font-black"><Plus size={14} /></button>
                            </div>
                            <div className="text-right">
                              <p className="text-[9px] font-bold text-gray-300 uppercase tracking-widest line-through leading-none mb-1">${((item.price * 1.25) * item.quantity).toLocaleString()}</p>
                              <span className="font-black text-dark text-[15px] md:text-base tracking-tighter block leading-none">${(item.price * item.quantity).toLocaleString()}</span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="p-8 border-t border-gray-50 bg-white space-y-6">
              {cartItems.length > 0 && (
                <>
                  <div className="bg-gray-50 p-6 rounded-[2.5rem] space-y-4 border border-gray-100">
                    <div className="flex justify-between items-center text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-1">
                      <span>{t('subtotal_gross')}</span>
                      <span className="line-through opacity-40">${(cartTotal * 1.25).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[11px] font-black text-dark uppercase tracking-[0.2em] px-1">{t('total_to_pay')}</span>
                      <span className="text-3xl font-black text-dark tracking-tighter flex items-start gap-1">
                        <span className="text-sm pt-1">$</span>{cartTotal.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 bg-[#FFF9F5] p-5 rounded-2xl border border-primary/10 text-primary">
                    <AlertCircle size={20} className="flex-shrink-0 mt-0.5" />
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black uppercase tracking-widest leading-none mb-1">{t('limited_stock')}</span>
                      <p className="text-[9px] font-bold uppercase tracking-wider opacity-70 leading-relaxed">
                        {t('stock_desc')}
                      </p>
                    </div>
                  </div>

                  <button onClick={handleCheckout}
                    className="w-full relative h-[72px] bg-primary text-white rounded-2xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-4 shadow-[0_20px_50px_-10px_rgba(224,123,42,0.4)] hover:-translate-y-1 active:scale-95 transition-all group overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    {t('checkout_btn')}
                    <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform duration-500" />
                  </button>

                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <div className="flex items-center justify-center gap-1.5 text-[9px] font-black text-dark/70 uppercase tracking-widest bg-gray-50 py-1.5 rounded-lg border border-gray-100">
                      <Zap size={14} className="text-primary"/> {t('info_ship_title')}
                    </div>
                    <div className="flex items-center justify-center gap-1.5 text-[9px] font-black text-dark/70 uppercase tracking-widest bg-gray-50 py-1.5 rounded-lg border border-gray-100">
                      <CheckCircle2 size={14} className="text-green-600"/> {t('warranty_label')}
                    </div>
                  </div>
                </>
              )}
              {cartItems.length === 0 && (
                <button onClick={() => setIsCartOpen(false)} className="w-full h-[72px] bg-dark text-white rounded-2xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-black transition-all">
                  {t('back_to_store')}
                </button>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
