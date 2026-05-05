import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, CreditCard, Truck, User,
  CheckCircle2, ShoppingBag, ArrowRight, ShieldCheck,
  Lock, Zap, DollarSign, Loader2
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';
import API from '../utils/api';
import toast from 'react-hot-toast';

import { initMercadoPago } from '@mercadopago/sdk-react';

const CheckoutPage = () => {
    // Initialize Mercado Pago
    initMercadoPago(import.meta.env.VITE_MERCADO_PAGO_PUBLIC_KEY);

  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [formData, setFormData] = useState({ 
    email: '', 
    firstName: '', 
    lastName: '', 
    phone: '',
    address: '', 
    city: '', 
    zipCode: '', 
    paymentMethod: 'Mercado Pago' 
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    if (step < 3) setStep(step + 1);
    else handleCompleteOrder();
  };

  const handleCompleteOrder = async () => {
    try {
      setIsProcessing(true);
      
      const orderData = {
        orderItems: cartItems.map(item => ({
          name: item.title,
          qty: item.quantity,
          image: item.image,
          price: item.price,
          product: item.productId || item._id || item.id
        })),
        shippingAddress: {
          street: formData.address,
          city: formData.city,
          zip: formData.zipCode,
          phone: formData.phone
        },
        paymentMethod: formData.paymentMethod,
        totalPrice: cartTotal
      };

      const res = await API.post('/orders', orderData);
      
      if (res.data) {
        // If payment method is Mercado Pago, create preference and redirect
        if (formData.paymentMethod === 'Mercado Pago') {
          const preferenceRes = await API.post('/payments/create_preference', {
            items: orderData.orderItems,
            orderId: res.data._id
          });

          if (preferenceRes.data.init_point) {
            window.location.href = preferenceRes.data.init_point;
            return;
          }
        }

        localStorage.setItem('last_order', JSON.stringify({
          id: res.data._id || `#OXD-${Math.floor(Math.random()*10000)}`,
          total: cartTotal,
          destination: `${formData.city}, ${formData.address}`
        }));
        
        toast.success('Order placed successfully!');
        clearCart();
        navigate(`/order-success?id=${res.data._id}`);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order. Please check your data.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (cartItems.length === 0 && step < 3) {
    return (
      <div className="min-h-screen pt-40 pb-24 flex flex-col items-center justify-center text-center p-6 bg-light/50 font-sans">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="card-premium p-12 max-w-sm">
          <div className="w-20 h-20 bg-gray-100 rounded-[32px] flex items-center justify-center mb-10 mx-auto"><ShoppingBag size={40} className="text-gray-300" /></div>
          <h2 className="text-3xl font-black text-dark tracking-tighter uppercase mb-4">Empty Cart</h2>
          <p className="text-gray-500 mb-10 font-bold">There are no products in your order to proceed with payment.</p>
          <Link to="/" className="w-full btn-primary py-5">BACK TO STORE</Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light/30 pt-32 pb-24 font-sans">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
          <div className="flex items-center gap-4">
             <Link to="/"><Logo subtext="Safe Checkout" /></Link>
          </div>
          <div className="flex items-center gap-4 sm:gap-8 md:gap-12 relative">
            {[
              { id: 1, label: 'Delivery', icon: <Truck size={16} /> },
              { id: 2, label: 'Payment', icon: <CreditCard size={16} /> },
              { id: 3, label: 'Review', icon: <CheckCircle2 size={16} /> },
            ].map(s => (
              <div key={s.id} className="flex items-center gap-3 group">
                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${step >= s.id ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20' : 'bg-white border-gray-200 text-gray-300'}`}>
                  {step > s.id ? <CheckCircle2 size={16} /> : s.icon}
                </div>
                <span className={`text-[10px] font-black uppercase tracking-widest hidden sm:block ${step >= s.id ? 'text-dark' : 'text-gray-300'}`}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 xl:gap-20 items-start">
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div key="step-1" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                  <div className="card-premium p-8 md:p-12 mb-8">
                    <h3 className="text-2xl font-black text-dark mb-10 flex items-center gap-3 tracking-tighter uppercase">
                      <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary"><User size={20} /></div>
                      Shipping Information
                    </h3>
                    <form onSubmit={handleNextStep} className="space-y-8">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div><label className="label-lite">Email Address</label><input name="email" type="email" required value={formData.email} onChange={handleInputChange} placeholder="john@example.com" className="input-premium" /></div>
                        <div><label className="label-lite">Phone Number</label><input name="phone" type="tel" required value={formData.phone} onChange={handleInputChange} placeholder="+54 11 1234-5678" className="input-premium" /></div>
                      </div>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div><label className="label-lite">First Name</label><input name="firstName" type="text" required value={formData.firstName} onChange={handleInputChange} placeholder="John" className="input-premium" /></div>
                        <div><label className="label-lite">Last Name</label><input name="lastName" type="text" required value={formData.lastName} onChange={handleInputChange} placeholder="Doe" className="input-premium" /></div>
                      </div>
                      <div><label className="label-lite">Street Address</label><input name="address" type="text" required value={formData.address} onChange={handleInputChange} placeholder="123 Main St" className="input-premium" /></div>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div><label className="label-lite">City / Province</label><input name="city" type="text" required value={formData.city} onChange={handleInputChange} placeholder="Buenos Aires" className="input-premium" /></div>
                        <div><label className="label-lite">Zip Code</label><input name="zipCode" type="text" required value={formData.zipCode} onChange={handleInputChange} placeholder="C1234AB" className="input-premium" /></div>
                      </div>
                      <div className="pt-6">
                        <button type="submit" className="w-full btn-primary py-6 flex items-center justify-center gap-4 text-base active:scale-95 transition-transform uppercase">
                           Payment Method <ArrowRight size={20} />
                        </button>
                      </div>
                    </form>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div key="step-2" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                  <div className="card-premium p-8 md:p-12 mb-8">
                    <h3 className="text-2xl font-black text-dark mb-10 flex items-center gap-3 tracking-tighter uppercase">
                      <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary"><CreditCard size={20} /></div>
                      Payment Strategy
                    </h3>
                    <div className="space-y-6">
                      {[
                        { id: 'Mercado Pago', label: 'Mercado Pago', sub: 'Instant & Secure', icon: 'M' },
                        { id: 'Bank Transfer', label: 'Bank Transfer', sub: 'Manual Verification', icon: <DollarSign size={22} /> },
                      ].map(m => (
                        <button key={m.id} onClick={() => setFormData({ ...formData, paymentMethod: m.id })}
                          className={`w-full p-8 rounded-[32px] border-2 text-left transition-all flex items-center justify-between active:scale-[0.98] ${formData.paymentMethod === m.id ? 'border-primary bg-primary/5 shadow-xl shadow-primary/10' : 'border-light hover:border-gray-200'}`}>
                          <div className="flex items-center gap-6">
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-2xl transition-all ${formData.paymentMethod === m.id ? 'bg-primary text-white' : 'bg-gray-100 text-gray-300'}`}>{m.icon}</div>
                            <div>
                              <p className="font-black text-dark text-lg uppercase tracking-tight">{m.label}</p>
                              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{m.sub}</p>
                            </div>
                          </div>
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${formData.paymentMethod === m.id ? 'border-primary bg-primary' : 'border-gray-200'}`}>
                            {formData.paymentMethod === m.id && <CheckCircle2 size={14} className="text-white" />}
                          </div>
                        </button>
                      ))}
                    </div>
                    <div className="mt-12 flex flex-col sm:flex-row gap-4 pt-4">
                      <button onClick={() => setStep(1)} className="btn-outline py-5 flex-1 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 active:scale-95 transition-transform uppercase font-black text-[10px] tracking-widest leading-none flex items-center justify-center gap-2"><ChevronLeft size={16} /> Previous</button>
                      <button onClick={() => setStep(3)} className="btn-primary py-5 flex-[2] flex items-center justify-center gap-4 active:scale-95 transition-transform uppercase font-black text-[10px] tracking-widest leading-none">Review Order <Zap size={18} /></button>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div key="step-3" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                  <div className="card-premium p-8 md:p-12 mb-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-5"><ShieldCheck size={120} /></div>
                    <h3 className="text-2xl font-black text-dark mb-10 border-b border-light-border pb-8 uppercase tracking-tighter">Order Synthesis</h3>
                    <div className="space-y-10 mb-12">
                      <div className="bg-light p-8 rounded-[32px] border border-light-border flex items-start gap-6">
                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0"><User size={22} className="text-primary" /></div>
                        <div className="flex-1">
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 leading-none">Shipping To</p>
                          <p className="font-black text-dark uppercase">{formData.firstName} {formData.lastName}</p>
                          <p className="text-xs font-bold text-gray-500 mt-1 uppercase leading-tight">{formData.address}, {formData.city}, {formData.zipCode}</p>
                        </div>
                      </div>
                      <div className="bg-light p-8 rounded-[32px] border border-light-border flex items-start gap-6">
                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0"><CreditCard size={22} className="text-primary" /></div>
                        <div className="flex-1">
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 leading-none">Method selected</p>
                          <p className="font-black text-dark uppercase">{formData.paymentMethod}</p>
                          <p className="text-xs font-bold text-emerald-600 mt-1 uppercase">Encrypted Connection</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 pt-10">
                      <button onClick={() => setStep(2)} className="btn-outline py-5 flex-1 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 active:scale-95 transition-transform uppercase font-black text-[10px] tracking-widest flex items-center justify-center gap-2"><ChevronLeft size={16} /> Back</button>
                      <button onClick={handleCompleteOrder} disabled={isProcessing} 
                        className="btn-primary py-5 flex-[2] flex items-center justify-center gap-4 group active:scale-95 transition-transform uppercase font-black text-[10px] tracking-widest">
                        {isProcessing ? <Loader2 size={20} className="animate-spin" /> : <Lock size={20} />}
                        Pay ${cartTotal.toLocaleString()} & Finish
                        {!isProcessing && <CheckCircle2 size={20} className="opacity-0 group-hover:opacity-100 transition-opacity" />}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="lg:sticky lg:top-36">
            <div className="card-premium p-8 md:p-10 border border-light-border shadow-2xl relative overflow-hidden">
              <h4 className="text-xl font-black text-dark mb-8 border-b border-light-border pb-6 uppercase tracking-tighter">Order Elements</h4>
              <div className="space-y-6 mb-10 max-h-[320px] overflow-y-auto pr-2 custom-scrollbar">
                {cartItems.map(item => (
                  <div key={item.id} className="flex gap-4 items-center">
                    <div className="w-16 h-16 bg-light rounded-2xl overflow-hidden border border-light-border p-1">
                      <img src={item.image || '/assets/img-1.png'} alt={item.title} className="w-full h-full object-contain" />
                    </div>
                    <div className="flex-1">
                      <h5 className="text-[11px] font-black text-dark leading-tight uppercase truncate max-w-[140px]">{item.title}</h5>
                      <p className="text-[9px] font-bold text-gray-400 uppercase mt-1">{item.quantity}x {item.variant || 'Standard'} · {item.color || 'Original'}</p>
                    </div>
                    <span className="text-[11px] font-black text-dark tracking-tighter">${(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <div className="bg-light p-6 rounded-[24px] space-y-4 mb-4 border border-light-border">
                <div className="flex justify-between items-center text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  <span>Transport</span><span className="text-emerald-600">Free</span>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                  <span className="text-[11px] font-black text-dark uppercase tracking-widest">Grand Total</span>
                  <span className="text-3xl font-black text-dark tracking-tighter">${cartTotal.toLocaleString()}</span>
                </div>
              </div>
              <div className="pt-4 flex flex-col items-center gap-2">
                 <div className="flex items-center gap-2 text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] opacity-80">
                  <ShieldCheck size={12} className="text-primary" /> End-to-End Encryption Active
                </div>
              </div>
            </div>
            <div className="mt-6 bg-primary rounded-3xl p-6 shadow-xl shadow-primary/30 relative overflow-hidden">
              <div className="relative z-10">
                <p className="text-white/70 text-[10px] font-black uppercase tracking-widest mb-1">Exclusive Promo</p>
                <p className="text-white font-black text-lg leading-tight uppercase tracking-tighter">Pay with Bank Transfer and save an additional 10%.</p>
              </div>
              <div className="absolute top-0 right-0 w-32 h-full bg-white/10 skew-x-[30deg] translate-x-12 translate-y-2 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      <div className="container-custom mt-20 pt-10 border-t border-gray-200">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { id: 1, label: 'Secure Purchase', icon: <ShieldCheck size={24} />, desc: 'We protect your data' },
            { id: 2, label: 'Free Shipping', icon: <Truck size={24} />, desc: 'Straight to your door' },
            { id: 3, label: 'Fast Delivery', icon: <Zap size={24} />, desc: 'In 24/48 hours' },
            { id: 4, label: 'Interest-free Installments', icon: <CreditCard size={24} />, desc: 'With Mercado Pago' },
          ].map((v, idx) => (
            <div key={idx} className="flex flex-col items-center text-center gap-2 opacity-30 group hover:opacity-100 transition-all">
              <div className="text-dark group-hover:text-primary transition-colors">{v.icon}</div>
              <span className="text-[10px] font-black text-dark uppercase tracking-widest">{v.label}</span>
              <span className="text-[9px] font-bold text-gray-400 uppercase hidden sm:block">{v.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
