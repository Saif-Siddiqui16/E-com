import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Truck, Package, Mail, ArrowRight, ShoppingBag, MapPin, CreditCard, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo';

const OrderConfirmationPage = () => {
  const [order, setOrder] = useState({ id: 'PROCESSING...', total: 0, destination: 'Loading...' });

  useEffect(() => {
    const lastOrderStr = localStorage.getItem('last_order');
    let orderData = null;
    
    if (lastOrderStr && lastOrderStr !== 'undefined') {
      try { orderData = JSON.parse(lastOrderStr); } catch (e) { console.error("Error reading order", e); }
    }

    if (orderData) {
      setOrder(orderData);
    } else {
      // Fallback if refreshed or direct link (id from URL)
      const urlParams = new URLSearchParams(window.location.search);
      const urlId = urlParams.get('id');
      if (urlId) {
        setOrder({ id: urlId, total: 0, destination: 'Processing Address...' });
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-light/30 pt-40 pb-24 font-outfit">
      <div className="container-custom max-w-4xl">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
          className="card-premium p-8 md:p-16 text-center shadow-2xl shadow-black/10 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary/10 via-primary to-primary/10" />
          <div className="absolute inset-x-0 bottom-0 bg-primary/5 h-64 blur-[100px] -z-10 translate-y-1/2 pointer-events-none" />

          <div className="w-24 h-24 bg-success/10 rounded-[40px] flex items-center justify-center text-success mx-auto mb-10 shadow-xl shadow-success/10 border border-success/20">
            <CheckCircle2 size={48} className="animate-pulse" />
          </div>

          <div className="section-tag mb-4">PAYMENT CONFIRMED</div>
          <h1 className="text-4xl md:text-5xl font-black text-dark mb-6 tracking-tighter uppercase leading-[0.9]">
            THANK YOU FOR YOUR PURCHASE <br /> AT <span className="text-primary italic">OXIDUR®</span>!
          </h1>
          <p className="text-gray-500 font-bold max-w-md mx-auto mb-12">
            Your order was processed successfully and will soon be on its way to protect your metals.
          </p>

          <div className="bg-light rounded-[32px] p-8 mb-12 border border-light-border grid md:grid-cols-2 gap-8 text-left">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm text-primary"><ShoppingBag size={20} /></div>
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Order Number</p>
                  <p className="font-black text-dark text-lg uppercase tracking-tight">{order.id}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm text-primary"><MapPin size={20} /></div>
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Shipping Destination</p>
                  <p className="font-bold text-dark text-sm uppercase tracking-tight max-w-[200px] truncate">{order.destination}</p>
                </div>
              </div>
            </div>
            <div className="space-y-6 md:border-l md:border-gray-200 md:pl-8">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm text-primary"><CreditCard size={20} /></div>
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Total Paid</p>
                  <p className="font-black text-dark text-lg uppercase tracking-tight">${parseFloat(order.total).toLocaleString()}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm text-primary"><Truck size={20} /></div>
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Estimated Delivery</p>
                  <p className="font-bold text-success text-sm uppercase tracking-tight">24 to 48 business hours</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { i: <Mail className="text-primary" />, t: 'Email sent', d: 'You will receive the receipt in your email.' },
              { i: <Package className="text-primary" />, t: 'Preparation', d: 'Our team is already preparing the shipment.' },
              { i: <Truck className="text-primary" />, t: 'Tracking', d: 'We will notify you when the order is shipped.' },
            ].map((step, idx) => (
              <div key={idx} className="flex flex-col items-center gap-3 p-6 bg-white border border-light-border rounded-3xl group hover:border-primary/20 transition-all shadow-sm">
                <div className="w-12 h-12 bg-light rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-transform">{step.i}</div>
                <h4 className="font-black text-dark text-xs uppercase tracking-tight">{step.t}</h4>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-relaxed">{step.d}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link to="/" className="w-full sm:w-auto btn-primary py-5 px-10 flex items-center justify-center gap-3 active:scale-95 transition-transform">
              BACK TO STORE <ArrowRight size={20} />
            </Link>
          </div>
        </motion.div>

        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-10 p-10 bg-dark rounded-[48px] text-white overflow-hidden relative shadow-2xl">
          <div className="absolute top-0 right-0 w-[400px] h-full bg-primary/10 rounded-full blur-[100px] translate-x-1/2 pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-10 text-center md:text-left">
            <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center shadow-xl shadow-primary/5">
              <Logo iconColor="text-primary" className="w-16 h-16" showText={false} />
            </div>
            <div>
              <h4 className="text-2xl font-black italic tracking-tighter uppercase mb-1">Don't run out of stock!</h4>
              <p className="text-white/40 text-sm font-bold uppercase tracking-widest">Get an EXTRA 10% with coupon <span className="text-primary font-black uppercase">OXIDURPRO10</span></p>
            </div>
          </div>
          <Link to="/" className="relative z-10 btn-outline border-white/20 text-white hover:bg-white hover:text-dark px-10 py-5 whitespace-nowrap active:scale-95 transition-all text-xs lg:text-sm">
            BUY MORE <ChevronRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;
