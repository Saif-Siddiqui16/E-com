import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, CheckCircle2, ChevronRight, Package, Truck, Zap, Check, Loader2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import API from '../utils/api';
import toast from 'react-hot-toast';
import { useLanguage } from '../context/LanguageContext';

const BundleCard = ({ bundle, onAdd }) => {
  const { t } = useLanguage();
  const [added, setAdded] = useState(false);

  const handleClick = () => {
    onAdd(bundle);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  return (
    <div className={`relative rounded-[32px] shadow-2xl border-2 p-6 md:p-8 flex flex-col h-full ${
      bundle.darkTheme ? 'bg-[#1A1A1A] border-white/10 text-white' : 'bg-white border-gray-100 text-dark'
    }`}>
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[80px] -translate-y-1/3 translate-x-1/4 pointer-events-none" />

      <div className="relative z-10 flex items-start justify-between gap-4 mb-3">
        <h3 className="text-2xl md:text-3xl font-black tracking-tighter uppercase leading-tight flex-1">{bundle.title}</h3>
        {bundle.badge && (
          <span className={`flex-shrink-0 px-3 py-1.5 font-black text-[9px] uppercase tracking-widest rounded-full border ${
            bundle.darkTheme ? 'bg-primary border-primary text-white' : 'bg-primary/10 border-primary/20 text-primary'
          }`}>{bundle.badge}</span>
        )}
      </div>

      <p className={`relative z-10 text-xs leading-relaxed mb-4 pb-4 border-b ${
        bundle.darkTheme ? 'text-white/40 border-white/10' : 'text-gray-400 border-gray-100'
      }`}>{bundle.description}</p>

      <div className="relative z-10 space-y-2.5 mb-6">
        {(bundle.includedItems || []).map((item, index) => (
          <div key={index} className="flex items-center gap-3">
            <CheckCircle2 size={16} className="text-primary flex-shrink-0" />
            <span className="text-[10px] font-black uppercase tracking-widest leading-none">{item}</span>
          </div>
        ))}
      </div>

      <div className="relative z-10 flex items-center gap-4 mb-6">
        <div className="flex flex-col">
          {bundle.oldPrice && (
            <span className={`text-[9px] font-bold uppercase tracking-widest line-through ${bundle.darkTheme ? 'text-white/20' : 'text-gray-300'}`}>
              ${bundle.oldPrice.toLocaleString()}
            </span>
          )}
          <span className="text-4xl font-black tracking-tighter">${bundle.price.toLocaleString()}</span>
        </div>
        {bundle.oldPrice && (
          <div className="bg-red-500 text-white text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
            -{Math.round((1 - bundle.price / bundle.oldPrice) * 100)}% {t('off_label')}
          </div>
        )}
      </div>

      <div className="relative z-20 mt-auto pt-2">
        <button type="button" onClick={handleClick}
          className={`w-full py-4 rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all duration-300 active:scale-95 cursor-pointer ${
            bundle.darkTheme ? 'bg-primary text-white hover:brightness-110 shadow-xl shadow-primary/30' : 'bg-[#1A1A1A] text-white hover:bg-black shadow-xl shadow-black/20'
          }`}>
          <AnimatePresence mode="wait">
            {added ? (
              <motion.span key="added" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} className="flex items-center gap-2">
                <Check size={18} /> {t('added_to_cart_upper') || 'ADDED TO CART!'}
              </motion.span>
            ) : (
              <motion.span key="add" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} className="flex items-center gap-2">
                <ShoppingCart size={18} /> {t('add_pack') || 'ADD PACK'} <ChevronRight size={16} />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </div>
  );
};

const Offers = () => {
  const { t } = useLanguage();
  const { addToCart, setIsCartOpen } = useCart();
  const [bundles, setBundles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        setLoading(true);
        const res = await API.get('/offers');
        // Filter only active ones
        setBundles(res.data.filter(o => o.isActive));
      } catch (err) {
        console.error('Failed to load offers');
      } finally {
        setLoading(false);
      }
    };
    fetchOffers();
  }, []);

  const handleAddBundle = (bundle) => {
    addToCart({ 
      id: bundle._id || bundle.id, 
      title: bundle.title, 
      price: bundle.price, 
      quantity: 1, 
      variant: t('expert_solution_label'), 
      image: bundle.image || '/assets/official-bucket.png' 
    });
    setIsCartOpen(true);
  };

  return (
    <section id="offers" className="py-8 md:py-10 bg-white relative scroll-mt-20 min-h-[300px]">
      {loading ? (
        <div className="flex justify-center items-center h-[300px]">
           <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      ) : bundles.length === 0 ? (
        <div className="container-custom text-center py-20 opacity-30">
           <div className="section-tag mb-3">{t('offers')}</div>
           <h2 className="text-2xl font-black uppercase text-dark">{t('offers_empty_title')}</h2>
           <p className="text-xs font-bold uppercase tracking-widest mt-2">{t('offers_empty_desc')}</p>
        </div>
      ) : (
      <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }} className="container-custom relative z-10">
        <div className="text-center mb-10">
          <div className="section-tag mb-3">{t('save_on_project')}</div>
          <h2 className="text-3xl md:text-5xl font-black text-dark uppercase tracking-tighter leading-none mb-3">
             {t('mega_offers').split(' ').slice(0, 1).join(' ')} <span className="text-primary tracking-tighter">{t('mega_offers').split(' ').slice(1).join(' ')}</span>
          </h2>
          <p className="max-w-2xl mx-auto text-gray-500 text-xs md:text-sm uppercase font-black tracking-widest leading-relaxed">
            {t('combos_description')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          {bundles.map((bundle, i) => (
            <motion.div key={bundle._id || bundle.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }} className="h-full">
              <BundleCard bundle={bundle} onAdd={handleAddBundle} />
            </motion.div>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200 flex flex-wrap justify-center gap-x-8 gap-y-4 items-center text-dark/30">
          <div className="flex items-center gap-3"><Truck size={22} /><span className="font-black text-xs uppercase tracking-widest">{t('nationwide_shipping')}</span></div>
          <div className="flex items-center gap-3"><Package size={22} /><span className="font-black text-xs uppercase tracking-widest">{t('secure_packaging')}</span></div>
          <div className="flex items-center gap-3"><Zap size={22} /><span className="font-black text-xs uppercase tracking-widest">{t('cash_on_delivery')}</span></div>
        </div>
      </motion.div>
      )}
    </section>
  );
};

export default Offers;
