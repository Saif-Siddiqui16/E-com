import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Star, ChevronRight, Check, Plus, Minus, ArrowRight, ShieldCheck, Zap, Droplets, Truck } from 'lucide-react';
import Hero from '../components/Hero';
import VideoShowcase from '../components/VideoShowcase';
import TrustBar from '../components/TrustBar';
import Benefits from '../components/Benefits';
import Offers from '../components/Offers';
import Testimonials from '../components/Testimonials';
import HowToUse from '../components/HowToUse';
import FinalCTA from '../components/FinalCTA';
import Logo from '../components/Logo';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { Link, useNavigate } from 'react-router-dom';
import API from '../utils/api';

const FALLBACK_IMAGE = '/assets/official-bucket.png';
const DEFAULT_GALLERY = [
  '/assets/official-bucket.png',
  '/assets/paint-image2.jpeg',
  '/assets/paint-image3.jpeg',
  '/assets/paint-image4.jpeg',
];

const HEX_COLOR_REGEX = /^#([0-9A-F]{3}|[0-9A-F]{6})$/i;
const normalizeHex = (value) => {
  if (!value) return null;
  const raw = String(value).trim();
  const withHash = raw.startsWith('#') ? raw : `#${raw}`;
  if (!HEX_COLOR_REGEX.test(withHash)) return null;
  if (withHash.length === 4) {
    return `#${withHash[1]}${withHash[1]}${withHash[2]}${withHash[2]}${withHash[3]}${withHash[3]}`.toUpperCase();
  }
  return withHash.toUpperCase();
};

const HomePage = () => {
  const { t } = useLanguage();
  const { addToCart, setIsCartOpen } = useCart();
  const [featuredProduct, setFeaturedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [addedPopup, setAddedPopup] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFeaturedProduct = async () => {
      try {
        const { data } = await API.get('/products');
        const firstAvailable = (data || []).find((p) => (p.stock || 0) > 0) || (data || [])[0] || null;
        setFeaturedProduct(firstAvailable);
      } catch (error) {
        setFeaturedProduct(null);
      }
    };
    fetchFeaturedProduct();
  }, []);

  const gallery = useMemo(() => {
    if (!featuredProduct) return DEFAULT_GALLERY;
    const uploaded = Array.isArray(featuredProduct.images) ? featuredProduct.images.filter(Boolean) : [];
    const main = featuredProduct.img ? [featuredProduct.img] : [];
    const unique = [...new Set([...main, ...uploaded])];
    return unique.length > 0 ? unique.slice(0, 4) : DEFAULT_GALLERY;
  }, [featuredProduct]);

  const sizes = useMemo(() => {
    if (!featuredProduct?.sizes?.length) return ['1 Liter'];
    return featuredProduct.sizes;
  }, [featuredProduct]);

  const colorOptions = useMemo(() => {
    const raw = featuredProduct?.colors;
    if (!raw || raw.length === 0) {
      return [
        { name: 'Black', hex: '#1A1A1A' },
        { name: 'Grey', hex: '#6B7280' },
        { name: 'White', hex: '#F9FAFB', border: true },
        { name: 'Brown', hex: '#5D4037' },
      ];
    }
    return raw.map((c, idx) => {
      if (typeof c === 'object' && c !== null) {
        const hex = normalizeHex(c.hex) || '#1A1A1A';
        return { name: c.name || `Color ${idx + 1}`, hex, border: hex === '#FFFFFF' };
      }
      const asHex = normalizeHex(c);
      if (asHex) return { name: asHex, hex: asHex, border: asHex === '#FFFFFF' };
      return { name: String(c), hex: '#1A1A1A' };
    });
  }, [featuredProduct]);

  useEffect(() => {
    setSelectedSize((prev) => (prev && sizes.includes(prev) ? prev : sizes[0]));
  }, [sizes]);

  useEffect(() => {
    const names = colorOptions.map((c) => c.name);
    setSelectedColor((prev) => (prev && names.includes(prev) ? prev : colorOptions[0]?.name || ''));
  }, [colorOptions]);

  const price = Number(featuredProduct?.price) || 0;
  const oldPrice = Number(featuredProduct?.oldPrice) || Math.round(price * 1.25);

  const handleAddToCart = () => {
    if (!featuredProduct) return;
    const selectedColorObj = colorOptions.find((c) => c.name === selectedColor);
    addToCart({
      id: `${featuredProduct._id || 'featured'}-${String(selectedSize).toLowerCase().replace(/\s+/g, '-')}-${String(selectedColor).toLowerCase().replace(/\s+/g, '-')}`,
      productId: featuredProduct._id,
      title: featuredProduct.name || 'OXIDUR® Anti-rust Enamel',
      price,
      quantity: qty,
      variant: selectedSize,
      color: selectedColorObj?.name || selectedColor,
      image: featuredProduct.img || featuredProduct.images?.[0] || FALLBACK_IMAGE,
    });
    setAddedPopup(true);
    setTimeout(() => setAddedPopup(false), 3000);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    setTimeout(() => navigate('/checkout'), 400);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Hero />
      <VideoShowcase />
      <TrustBar />

      {/* Featured Product */}
      <motion.section initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }} id="product" className="py-6 md:py-8 bg-white relative overflow-hidden text-center">
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="container-custom relative z-10">
          <div className="mb-6 md:mb-8 text-center">
            <div className="section-tag inline-block mb-3">{t('revolutionary_product') || 'THE REVOLUTIONARY PRODUCT'}</div>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-dark uppercase tracking-tighter leading-tight">
              {t('direct_app').split(' OVER ')[0]} <br />
              <span className="text-primary tracking-tighter">{t('over_rust_label')}</span>
            </h2>
            <p className="text-gray-400 text-xs md:text-sm font-bold uppercase tracking-widest leading-relaxed max-w-2xl mx-auto mt-3">
              {t('industrial_solution_subtitle')}
            </p>
          </div>

          {/* Slider & Config Grid */}
          <div className="flex flex-col items-center w-full px-4 sm:px-6 md:px-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 xl:gap-24 items-start w-full max-w-[1340px]">
              
              {/* Left side: Main Visual/Slider */}
              <div className="w-full lg:sticky lg:top-32 space-y-3 sm:space-y-4 flex flex-col">
                <div className="relative aspect-[4/4] md:aspect-[4/3.5] rounded-[32px] bg-light border border-light-border overflow-hidden select-none group shadow-2xl flex-1 max-h-[580px] flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.img key={activeImg} initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4, ease: "easeOut" }} src={gallery[activeImg]}
                      alt={`OXIDUR Detalle ${activeImg + 1}`} loading="lazy" className="w-full h-full object-contain transition-transform duration-1000 group-hover:scale-105" />
                  </AnimatePresence>

                  <div className="absolute top-3 left-3 sm:top-6 sm:left-6 p-2 sm:p-2.5 bg-white/90 backdrop-blur-md rounded-xl shadow-lg flex flex-col items-center">
                    <span className="text-primary font-black text-xl leading-none">25%</span>
                    <span className="text-[9px] font-black uppercase text-dark opacity-40 leading-none mt-1.5">{t('off_label')}</span>
                  </div>
                  <div className="absolute bottom-3 right-3 sm:bottom-6 sm:right-6 p-2.5 sm:p-4 bg-dark/95 backdrop-blur-md rounded-2xl shadow-xl text-white flex items-center gap-2 sm:gap-3 max-w-[75%]">
                    <ShieldCheck className="text-primary shrink-0" size={18} />
                    <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-wider sm:tracking-widest leading-tight text-left">{t('industrial_quality_label')}</span>
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-2 sm:gap-4">
                  {gallery.map((img, i) => (
                    <button key={i} onClick={() => setActiveImg(i)}
                      className={`relative h-20 sm:h-24 md:h-36 rounded-2xl sm:rounded-3xl overflow-hidden border-2 transition-all duration-300 ${activeImg === i ? 'border-primary shadow-xl shadow-primary/20 scale-105 z-10' : 'border-transparent hover:border-gray-200 bg-gray-50'}`}>
                      <img src={img} alt="" className="w-full h-full object-contain p-2" />
                      {activeImg !== i && <div className="absolute inset-0 bg-dark/5 hover:bg-transparent transition-all" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Config & Buy */}
              <div className="flex flex-col h-full">
                <div className="bg-white rounded-[32px] p-4 md:p-5 border border-light-border shadow-2xl relative overflow-hidden flex flex-col w-full">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2 min-w-0">
                       <div className="flex gap-0.5">{[1,2,3,4,5].map(i => <Star key={i} size={14} className="text-primary fill-primary" />)}</div>
                       <span className="text-[9px] sm:text-[10px] font-black text-dark/30 uppercase tracking-[0.15em] sm:tracking-[0.2em] ml-1 pt-0.5 truncate">{t('sales_count_label')}</span>
                    </div>
                    <div className="bg-primary/5 px-2 py-1 rounded-full border border-primary/10 self-start sm:self-auto">
                      <span className="text-[8px] font-black text-primary uppercase tracking-wide sm:tracking-widest">{t('limited_offer_label')}</span>
                    </div>
                  </div>
                  <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} className="space-y-1 mb-4">
                    <h3 className="text-xl font-black text-dark leading-tight uppercase tracking-tight">
                      {featuredProduct?.name || 'ANTI-RUST ENAMEL OXIDUR®'}
                    </h3>
                    <div className="grid grid-cols-1 gap-2 mt-4 text-left">
                      <div className="flex items-center gap-2.5 text-[10px] font-black uppercase tracking-widest p-2 rounded-xl bg-primary/5 border border-primary/10 text-dark">
                        <Droplets size={16} className="text-primary flex-shrink-0"/> {t('fast_drying_formula_label')}
                      </div>
                      <div className="flex items-center gap-2.5 text-[10px] font-black uppercase tracking-widest p-2 rounded-xl bg-green-50 border border-green-200 text-green-700">
                        <Check size={16} strokeWidth={3} className="text-green-600 flex-shrink-0"/> {t('easy_application_label')}
                      </div>
                      <div className="flex items-center gap-2.5 text-[10px] font-black uppercase tracking-widest p-2 rounded-xl bg-dark/5 border border-dark/10 text-dark">
                        <ShieldCheck size={16} className="text-dark flex-shrink-0"/> {t('maximum_protection_label')}
                      </div>
                    </div>
                  </motion.div>

                  <div className="flex items-baseline gap-3 sm:gap-4 mb-4 pb-3 border-b border-gray-50">
                    <span className="text-3xl sm:text-4xl font-black text-dark tracking-tighter">${price.toLocaleString()}</span>
                    <span className="text-base sm:text-lg text-gray-300 line-through font-bold">${oldPrice.toLocaleString()}</span>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div>
                      <label className="text-[10px] font-black text-dark/40 uppercase tracking-widest block mb-2">{t('size_label')}:</label>
                      <div className="grid grid-cols-2 gap-3">
                        {sizes.map((size) => (
                          <button key={size} onClick={() => setSelectedSize(size)}
                            className={`py-3 px-4 rounded-2xl border-2 font-black text-[10px] uppercase tracking-widest transition-all duration-300 ${
                              selectedSize === size ? 'border-primary bg-primary text-white shadow-lg shadow-primary/20' : 'border-gray-100 text-gray-400 hover:border-gray-200 bg-gray-50'
                            }`}>{size}</button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1.5">
                        <label className="text-[9px] font-black text-dark uppercase opacity-60">{t('color_label')}:</label>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {colorOptions.map((c) => (
                          <button key={c.name} onClick={() => setSelectedColor(c.name)} title={c.name}
                            className={`w-8 h-8 rounded-full border-2 transition-all ${selectedColor === c.name ? 'border-primary scale-105' : 'border-white hover:border-gray-200'}`}
                            style={{ backgroundColor: c.hex }}>
                            {selectedColor === c.name && <Check size={14} className={c.name === 'White' ? 'text-dark' : 'text-white'} />}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-gray-50">
                      <div className="flex items-center gap-1 bg-gray-100 p-1.5 rounded-2xl w-fit">
                        <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-10 flex items-center justify-center rounded-xl bg-white text-dark shadow-sm hover:bg-primary hover:text-white transition-all"><Minus size={14} /></button>
                        <span className="w-10 text-center font-black text-dark text-base">{qty}</span>
                        <button onClick={() => setQty(qty + 1)} className="w-10 h-10 flex items-center justify-center rounded-xl bg-white text-dark shadow-sm hover:bg-primary hover:text-white transition-all"><Plus size={14} /></button>
                      </div>
                      <div className="text-left sm:text-right">
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block leading-none mb-1">{t('total_label')}:</span>
                        <span className="text-2xl font-black text-dark tracking-tighter">${(price * qty).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                   <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="grid sm:grid-cols-2 gap-3 mt-4">
                    <button onClick={handleAddToCart} className="w-full h-12 bg-primary text-white rounded-2xl font-black text-[11px] uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all active:scale-95">
                      <ShoppingCart size={18} /> {t('cart')}
                    </button>
                    <button onClick={handleBuyNow} className="w-full h-12 bg-dark text-white rounded-2xl font-black text-[11px] uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-black transition-all active:scale-95">
                      ⚡ {t('buy_now')}
                    </button>
                  </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-5 mt-5 border-t border-gray-100">
                    {[
                      { icon: <Zap size={16} fill="currentColor" />, text: t('free_24h_shipping_tag'), classes: 'text-primary bg-primary/10 border-primary/20' },
                      { icon: <Truck size={16} fill="currentColor" />, text: t('nationwide_shipping_label'), classes: 'text-dark bg-dark/5 border-dark/10' },
                      { icon: <Droplets size={16} fill="currentColor" />, text: t('water_based_label') || 'Water-Based Formula', classes: 'text-[#009EE3] bg-[#009EE3]/10 border-[#009EE3]/20' },
                      { icon: <Check size={16} strokeWidth={3} />, text: t('no_sanding_tag'), classes: 'text-green-600 bg-green-50 border-green-200' },
                    ].map((item, i) => (
                      <div key={i} className={`flex items-center gap-3 text-[10px] font-black uppercase tracking-widest p-2.5 rounded-xl border-2 ${item.classes}`}>
                        <div className="flex-shrink-0">{item.icon}</div>
                        <span className="text-dark leading-tight">{item.text}</span>
                      </div>
                    ))}
                  </div>

                  <AnimatePresence>
                    {addedPopup && (
                      <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }}
                        className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 p-4 sm:p-6 bg-success text-white rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-2xl z-50 shadow-success/40">
                        <div className="flex items-center gap-3 min-w-0">
                          <Check className="p-1 bg-white/20 rounded-lg" size={24} />
                          <div className="flex flex-col min-w-0">
                            <span className="font-black text-sm uppercase leading-none">{t('product_added_title')}</span>
                            <span className="text-[10px] opacity-70 font-bold mt-1 uppercase tracking-widest truncate">{t('click_to_buy_subtitle')}</span>
                          </div>
                        </div>
                        <button onClick={() => setIsCartOpen(true)} className="w-full sm:w-auto px-4 py-2 bg-white text-success rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all">{t('view_cart_btn')}</button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      <Benefits />
      <Offers />
      <Testimonials />
      <HowToUse />
      <FinalCTA />
    </motion.div>
  );
};

export default HomePage;
