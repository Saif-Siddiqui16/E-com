import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, ArrowRight, Play, Clock, ChevronLeft, ChevronRight, Sparkles, ShieldCheck, Zap, X, Truck, Droplets, Check, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import { useLanguage } from '../context/LanguageContext';
import toast from 'react-hot-toast';

const BEFORE_AFTER_IMG = '/assets/official-hero-transform.png';
const VIDEO_1 = '/assets/p-video-1.mp4';
const VIDEO_2 = '/assets/p-video-2.mp4';
const DEMO_VIDEO = '/assets/p-video-3.mp4';

const FloatingCard = ({ children, delay = 0, className = '', floatDelay = 0, tone = 'light' }) => (
  <motion.div
    initial={{ opacity: 0, y: 18, scale: 0.98 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay }}
    style={{ willChange: 'transform' }}
    whileHover={{ y: -4, scale: 1.01 }}
    className={`relative rounded-3xl border ${tone === 'dark' ? 'border-white/10 bg-black/60' : 'border-white/50 bg-white/80'
      } backdrop-blur-xl shadow-[0_20px_60px_-20px_rgba(0,0,0,0.25)] overflow-hidden ${className}`}
  >
    <div className="absolute inset-0 pointer-events-none">
      <div className={`absolute -top-16 -right-16 w-48 h-48 rounded-full ${tone === 'dark' ? 'bg-primary/20' : 'bg-primary/12'} blur-[40px]`} />
      <div className={`absolute -bottom-16 -left-20 w-56 h-56 rounded-full ${tone === 'dark' ? 'bg-[#FF512F]/15' : 'bg-[#FF512F]/8'} blur-[44px]`} />
      <div className={`absolute inset-0 ${tone === 'dark' ? 'bg-gradient-to-b from-white/10 to-white/0 opacity-60' : 'bg-gradient-to-b from-white/70 to-white/30 opacity-80'}`} />
    </div>
    <div className="relative p-2">{children}</div>
  </motion.div>
);

const FeatureChip = ({ icon, title, desc, tone = 'light', contrast = 'light' }) => {
  const toneCls =
    tone === 'primary'
      ? 'bg-primary/10 border-primary/20'
      : tone === 'dark'
        ? 'bg-dark/5 border-dark/10'
        : 'bg-white/60 border-white/50';

  const isDark = contrast === 'dark';
  const titleCls = isDark ? 'text-white' : 'text-dark';
  const descCls = isDark ? 'text-white/50' : 'text-gray-400';
  const iconWrapCls = isDark
    ? 'bg-white/10 border-white/10 text-white'
    : 'bg-white border-gray-100 text-dark';

  return (
    <div className={`flex items-center gap-3 rounded-2xl ${isDark ? '' : toneCls} py-1.5`}>
      <div className={`w-10 h-10 rounded-2xl border flex items-center justify-center flex-shrink-0 shadow-sm ${iconWrapCls}`}>
        {icon}
      </div>
      <div className="flex flex-col min-w-0">
        <span className={`text-[9px] font-black uppercase tracking-[0.2em] leading-none ${titleCls} truncate`}>
          {title}
        </span>
        <span className={`text-[10px] font-bold leading-tight mt-1.5 ${descCls} truncate`}>
          {desc}
        </span>
      </div>
    </div>
  );
};

const Hero = () => {
  const { t } = useLanguage();
  const [sliderPos, setSliderPos] = useState(50);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [activeLeftInfo, setActiveLeftInfo] = useState(null);
  const [activeRightInfo, setActiveRightInfo] = useState(null);
  const [activeMobileInfo, setActiveMobileInfo] = useState(null);
  const sliderRef = useRef(null);
  const draggingRef = useRef(false);
  const [isSliderHovering, setIsSliderHovering] = useState(false);
  const [isSliderDragging, setIsSliderDragging] = useState(false);
  const rafRef = useRef(0);

  const setSliderFromClientX = (clientX) => {
    const el = sliderRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.min(rect.right, Math.max(rect.left, clientX));
    const pct = ((x - rect.left) / rect.width) * 100;
    setSliderPos(Math.min(100, Math.max(0, pct)));
  };

  const onPointerDownSlider = (e) => {
    draggingRef.current = true;
    setIsSliderDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
    e.preventDefault?.();
    setSliderFromClientX(e.clientX);
  };

  const onPointerMoveSlider = (e) => {
    if (!draggingRef.current) return;
    e.preventDefault?.();
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => setSliderFromClientX(e.clientX));
  };

  const onPointerUpSlider = (e) => {
    draggingRef.current = false;
    setIsSliderDragging(false);
    if (e.currentTarget.releasePointerCapture) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const LEFT_INFO = [
    {
      id: 'direct',
      icon: <ShieldCheck size={16} className="text-primary" />,
      title: t('info_direct_title'),
      desc: t('info_direct_desc'),
      detailsTitle: t('info_direct_why'),
      details: [
        t('info_direct_d1'),
        t('info_direct_d2'),
        t('info_direct_d3'),
      ],
    },
    {
      id: 'water',
      icon: <Droplets size={16} className="text-primary" />,
      title: t('info_water_title'),
      desc: t('info_water_desc'),
      detailsTitle: t('info_water_why'),
      details: [
        t('info_water_d1'),
        t('info_water_d2'),
        t('info_water_d3'),
      ],
    },
    {
      id: 'easy',
      icon: <Check size={16} strokeWidth={3} className="text-green-600" />,
      title: t('info_easy_title'),
      desc: t('info_easy_desc'),
      detailsTitle: t('info_easy_why'),
      details: [
        t('info_easy_d1'),
        t('info_easy_d2'),
        t('info_easy_d3'),
      ],
    },
  ];

  const RIGHT_INFO = [
    {
      id: 'ship24',
      icon: <Truck size={16} className="text-primary" />,
      title: t('info_ship_title'),
      desc: t('info_ship_desc'),
      detailsTitle: t('info_ship_why'),
      details: [
        t('info_ship_d1'),
        t('info_ship_d2'),
        t('info_ship_d3'),
      ],
    },
    {
      id: 'dispatch',
      icon: <Clock size={16} className="text-primary" />,
      title: t('info_dispatch_title'),
      desc: t('info_dispatch_desc'),
      detailsTitle: t('info_dispatch_why'),
      details: [
        t('info_dispatch_d1'),
        t('info_dispatch_d2'),
        t('info_dispatch_d3'),
      ],
    },
    {
      id: 'rating',
      icon: <Star size={16} className="text-primary fill-primary" />,
      title: t('info_trust_title'),
      desc: t('info_trust_desc'),
      detailsTitle: t('info_trust_why'),
      details: [
        t('info_trust_d1'),
        t('info_trust_d2'),
        t('info_trust_d3'),
      ],
      hasDemo: true,
    },
  ];

  const MOBILE_INFO = [...LEFT_INFO, ...RIGHT_INFO].reduce((acc, item) => {
    acc[item.id] = item;
    return acc;
  }, {});

  useEffect(() => {
    if (isVideoModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isVideoModalOpen]);

  return (
    <section className="relative bg-[#FAFAFA] font-sans overflow-hidden pt-24 pb-2 md:pt-28 md:pb-4 flex flex-col justify-center">

      <div className="absolute inset-0 overflow-hidden -z-10 pointer-events-none">

        {/* Subtle Logo Watermark */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-[3] sm:scale-[4] md:scale-[6] lg:scale-[9] opacity-[0.03] mix-blend-multiply pointer-events-none">
          <Logo showText={false} className="opacity-100" />
        </div>
        <motion.div animate={{ x: [0, 50, 0], y: [0, 30, 0], scale: [1, 1.2, 1] }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] opacity-60" />
        <motion.div animate={{ x: [0, -40, 0], y: [0, 50, 0], scale: [1, 1.1, 1] }} transition={{ duration: 12, repeat: Infinity, ease: "linear", delay: 1 }}
          className="absolute top-[20%] -left-[10%] w-[500px] h-[500px] bg-[#FF512F]/5 rounded-full blur-[100px] opacity-40" />
      </div>

      <div className="container-custom max-w-[1440px] mx-auto flex flex-col items-center">

        {/* Badge */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative z-30 mb-2">
          <div className="px-5 py-2 bg-white/70 backdrop-blur-xl border border-white/50 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.04)] flex items-center gap-3">
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-5 h-5 rounded-full border-2 border-white bg-gray-100 overflow-hidden">
                  <img src={`https://i.pravatar.cc/50?u=${i}`} alt="Usuario" className="w-full h-full object-cover" loading="lazy" />
                </div>
              ))}
            </div>
            <span className="text-[10px] md:text-[12px] font-bold text-dark/70 tracking-widest uppercase flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              {t('hero_badge')}
            </span>
          </div>
        </motion.div>

        {/* Interactive Slider */}
        <div className="text-center mb-3">
          <p className="text-[9px] md:text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] bg-white border border-gray-100 py-1.5 px-5 rounded-full inline-block shadow-sm">
            {t('experience_change') || 'Experience the change.'} <span className="text-primary">{t('oxidur_tech')}</span>
          </p>
        </div>
        <div className="relative w-full max-w-[1600px] px-4 z-20 mb-4 md:mb-6">
          <div className="relative">
            {/* Desktop: side columns (outside image). Mobile/tablet: cards below. */}
            <div className="relative w-full max-w-[1340px] mx-auto">
              {/* Left boxes (desktop only) - outside image */}
              <div className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 -translate-x-full -ml-4 w-[225px] xl:w-[245px] space-y-2.5">
                {LEFT_INFO.map((item, idx) => {
                  const isOpen = activeLeftInfo === item.id;
                  return (
                    <div key={item.id} className="space-y-2">
                      <motion.button
                        type="button"
                        onClick={() => setActiveLeftInfo((prev) => (prev === item.id ? null : item.id))}
                        whileTap={{ scale: 0.99 }}
                        className="w-full text-left focus:outline-none"
                      >
                        <FloatingCard delay={0.12 + idx * 0.04} floatDelay={0} tone="dark" className="rounded-[30px] border-white/5">
                          <div className="flex items-center justify-between gap-4 px-3 py-1">
                            <div className="flex-1 min-w-0">
                              <FeatureChip
                                contrast="dark"
                                icon={item.icon}
                                title={item.title}
                                desc={item.desc}
                              />
                            </div>
                            <div className="flex items-center justify-center min-w-[50px]">
                             <span className="text-white/30 text-[9px] font-black uppercase tracking-[0.3em] group-hover:text-primary transition-colors">
                                 {isOpen ? t('close') || 'Close' : t('info') || 'Info'}
                               </span>
                            </div>
                          </div>
                        </FloatingCard>
                      </motion.button>

                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: -8, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: 'auto' }}
                            exit={{ opacity: 0, y: -8, height: 0 }}
                            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="rounded-3xl border border-white/10 bg-black/55 backdrop-blur-xl px-4 py-3 shadow-[0_16px_40px_-24px_rgba(0,0,0,0.35)]">
                              <div className="flex items-center justify-between gap-3">
                                <span className="text-[10px] font-black uppercase tracking-[0.25em] text-white/80">
                                  {item.detailsTitle}
                                </span>
                                <Link
                                  to="/shop"
                                  className="text-[10px] font-black uppercase tracking-[0.25em] text-primary hover:text-white transition-colors"
                                >
                                  {t('view_product') || 'View product'}
                                </Link>
                              </div>
                              <ul className="mt-2 space-y-1.5">
                                {item.details.map((detail) => (
                                  <li key={detail} className="text-[11px] font-bold text-white/70 leading-snug flex gap-2">
                                    <span className="text-primary mt-[2px]">•</span>
                                    <span>{detail}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              {/* Right boxes (desktop only) - outside image */}
              <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-full -mr-4 w-[225px] xl:w-[245px] space-y-2.5">
                {RIGHT_INFO.map((item, idx) => {
                  const isOpen = activeRightInfo === item.id;
                  return (
                    <div key={item.id} className="space-y-2">
                      <motion.button
                        type="button"
                        onClick={() => setActiveRightInfo((prev) => (prev === item.id ? null : item.id))}
                        whileTap={{ scale: 0.99 }}
                        className="w-full text-left focus:outline-none"
                      >
                        <FloatingCard delay={0.14 + idx * 0.04} floatDelay={0} tone="dark" className="rounded-[30px] border-white/5">
                          <div className="flex items-center justify-between gap-4 px-3 py-1">
                            <div className="flex-1 min-w-0">
                              <FeatureChip
                                contrast="dark"
                                icon={item.icon}
                                title={item.title}
                                desc={item.desc}
                              />
                            </div>
                            <div className="flex flex-col items-center justify-center gap-2 min-w-[60px]">
                              {item.hasDemo && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    setIsVideoModalOpen(true);
                                  }}
                                  className="h-7 px-4 rounded-xl bg-primary text-white text-[9px] font-black uppercase tracking-[0.2em] hover:bg-primary-dark transition-all active:scale-95 shadow-xl shadow-primary/20"
                                >
                                  Demo
                                </button>
                              )}
                              <span className="text-white/30 text-[9px] font-black uppercase tracking-[0.3em] group-hover:text-primary transition-colors">
                                {isOpen ? 'Close' : 'Info'}
                              </span>
                            </div>
                          </div>
                        </FloatingCard>
                      </motion.button>

                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: -8, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: 'auto' }}
                            exit={{ opacity: 0, y: -8, height: 0 }}
                            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="rounded-3xl border border-white/10 bg-black/55 backdrop-blur-xl px-4 py-3 shadow-[0_16px_40px_-24px_rgba(0,0,0,0.35)]">
                              <div className="flex items-center justify-between gap-3">
                                <span className="text-[10px] font-black uppercase tracking-[0.25em] text-white/80">
                                  {item.detailsTitle}
                                </span>
                                <Link
                                  to="/shop"
                                  className="text-[10px] font-black uppercase tracking-[0.25em] text-primary hover:text-white transition-colors"
                                >
                                  View product
                                </Link>
                              </div>
                              <ul className="mt-2 space-y-1.5">
                                {item.details.map((detail) => (
                                  <li key={detail} className="text-[11px] font-bold text-white/70 leading-snug flex gap-2">
                                    <span className="text-primary mt-[2px]">•</span>
                                    <span>{detail}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              {/* Center: slider (same size as before) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.98, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="group relative"
              >
                <div
                  ref={sliderRef}
                  className="relative aspect-[4/6] sm:aspect-[16/11] rounded-[2rem] md:rounded-[3rem] overflow-hidden bg-black shadow-[0_30px_100px_rgba(0,0,0,0.25)] border-[1px] border-white/40 ring-1 ring-black/5 touch-none select-none max-h-[90vh]"
                  onPointerDown={onPointerDownSlider}
                  onPointerMove={onPointerMoveSlider}
                  onPointerUp={onPointerUpSlider}
                  onPointerCancel={onPointerUpSlider}
                  onPointerEnter={() => setIsSliderHovering(true)}
                  onPointerLeave={() => {
                    setIsSliderHovering(false);
                    setIsSliderDragging(false);
                    draggingRef.current = false;
                  }}
                  style={{
                    cursor: isSliderDragging ? 'grabbing' : 'grab',
                  }}
                >
                  <AnimatePresence>
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: sliderPos > 25 ? 1 : 0, x: 0 }}
                      className="absolute top-3 left-3 md:top-6 md:left-6 z-30 pointer-events-none">
                      <div className="px-3 py-1.5 md:px-6 md:py-2.5 bg-black/40 backdrop-blur-lg border border-white/10 rounded-full text-white text-[8px] md:text-xs font-black uppercase tracking-widest shadow-xl">
                        {t('rust_state')}
                      </div>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: sliderPos < 75 ? 1 : 0, x: 0 }}
                      className="absolute top-3 right-3 md:top-6 md:right-6 z-30 pointer-events-none">
                      <div className="px-3 py-1.5 md:px-6 md:py-2.5 bg-gradient-to-r from-primary to-[#FF512F] border border-white/20 rounded-full text-white text-[8px] md:text-xs font-black uppercase tracking-widest">
                        {t('oxidur_tech_label')}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                  {/* Base Layer (After State - Metal) */}
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <img
                      src={BEFORE_AFTER_IMG}
                      alt="Estado Después"
                      className="absolute inset-y-0 right-0 w-[200%] h-full max-w-none object-cover object-center grayscale-[0.05]"
                      style={{ imageRendering: 'auto' }}
                    />
                    {/* Centered Small Logo - Technology Side */}
                    <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                       <div className="scale-[0.6] opacity-90 transition-all">
                          <Logo showText={true} textColor="text-black" />
                       </div>
                    </div>
                  </div>

                  {/* Overlay Layer (Before State - Rust) */}
                  <div
                    className="absolute inset-0 pointer-events-none overflow-hidden"
                    style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                  >
                    <img
                      src={BEFORE_AFTER_IMG}
                      alt="Estado Antes"
                      loading="lazy"
                      className="absolute inset-y-0 left-0 w-[200%] h-full max-w-none object-cover object-center"
                      style={{ imageRendering: 'auto' }}
                    />
                    {/* Centered Small Logo - Rust Side */}
                    <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                       <div className="scale-[0.6] opacity-70 transition-all">
                          <Logo showText={true} textColor="text-black" />
                       </div>
                    </div>
                  </div>
                  {/* Instruction pill (Clearly visible and interactive) */}
                  <AnimatePresence>
                    {!isSliderDragging && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, x: '-50%' }}
                        animate={{ opacity: 1, y: 0, x: '-50%' }}
                        exit={{ opacity: 0, scale: 0.9, x: '-50%' }}
                        className="absolute left-1/2 bottom-8 md:bottom-12 z-[80] pointer-events-none"
                      >
                        <div className="bg-white px-5 py-2.5 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex items-center gap-3 border border-gray-100">
                          <motion.div
                            animate={{ x: [0, -4, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                          >
                            <ChevronLeft size={18} className="text-primary" />
                          </motion.div>
                          <span className="text-dark text-[11px] font-black uppercase tracking-[0.25em] whitespace-nowrap">
                            {t('slide_to_see')}
                          </span>
                          <motion.div
                            animate={{ x: [0, 4, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                          >
                            <ChevronRight size={18} className="text-primary" />
                          </motion.div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Divider + handle (Zero-width anchor for perfect centering) */}
                  <div
                    className="absolute inset-y-0 z-[75] pointer-events-none w-0"
                    style={{ left: `${sliderPos}%` }}
                  >
                    {/* The White Line */}
                    <div className="absolute inset-y-0 w-[2px] bg-white shadow-[0_0_15px_rgba(255,255,255,0.5)] -translate-x-1/2" />

                    {/* The Handle Button */}
                    <motion.div
                      className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 pointer-events-auto z-[80] flex items-center justify-center"
                      animate={{
                        scale: isSliderDragging ? 1.15 : isSliderHovering ? 1.08 : 1,
                      }}
                      whileHover={{ scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    >
                      {/* Outer Glow */}
                      <div className={`absolute inset-0 rounded-full blur-xl transition-opacity duration-300 ${isSliderDragging || isSliderHovering ? 'opacity-40 bg-primary/40' : 'opacity-0'}`} />

                      <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-full bg-white shadow-[0_15px_45px_rgba(0,0,0,0.35)] border-2 border-white flex items-center justify-center cursor-grab active:cursor-grabbing">
                        <div className={`w-9 h-9 md:w-11 md:h-11 rounded-full bg-dark flex items-center justify-center transition-all duration-300 ${isSliderDragging ? 'scale-90 bg-primary' : 'scale-100'}`}>
                          <div className="flex gap-1 items-center text-white">
                            <ChevronLeft size={18} className="md:w-5 md:h-5" />
                            <div className="w-[1.5px] h-5 bg-white/20 rounded-full" />
                            <ChevronRight size={18} className="md:w-5 md:h-5" />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </div>


                </div>
              </motion.div>
            </div>

            {/* Mobile/tablet: responsive feature buttons (grid, not hidden/scroll) */}
            <div className="lg:hidden mt-4">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3"
              >
                {[
                  { id: 'direct', icon: <ShieldCheck size={16} className="text-primary" />, title: 'Direct on rust', desc: 'No sanding', tone: 'light' },
                  { id: 'water', icon: <Droplets size={16} className="text-primary" />, title: 'Water base', desc: 'Fast drying', tone: 'primary' },
                  { id: 'easy', icon: <Check size={16} strokeWidth={3} className="text-green-600" />, title: 'Simple application', desc: 'Paint in minutes', tone: 'dark' },
                  { id: 'ship24', icon: <Truck size={16} className="text-primary" />, title: '24h shipping', desc: 'Local', tone: 'primary' },
                  { id: 'dispatch', icon: <Clock size={16} className="text-primary" />, title: 'Fast dispatch', desc: 'Ships today', tone: 'light' },
                  { id: 'rating', icon: <Star size={16} className="text-primary fill-primary" />, title: '4.9 ★', desc: '+12k customers', tone: 'dark' },
                ].map((f, i) => (
                  <motion.button
                    key={f.id}
                    type="button"
                    onClick={() => setActiveMobileInfo((prev) => (prev === f.id ? null : f.id))}
                    whileTap={{ scale: 0.99 }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1], delay: 0.05 + i * 0.04 }}
                    className="text-left"
                  >
                    <FloatingCard delay={0} floatDelay={0} tone="dark" className="rounded-[24px]">
                      <div className="flex items-center justify-between gap-3 px-2 py-1">
                        <div className="flex-1 min-w-0">
                          <FeatureChip icon={f.icon} title={f.title} desc={f.desc} tone={f.tone} contrast="dark" />
                        </div>
                        <div className="flex flex-col items-center justify-center gap-1.5 min-w-[50px]">
                           {f.id === 'rating' && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  setIsVideoModalOpen(true);
                                }}
                                className="h-6 px-3 rounded-xl bg-primary text-white text-[8px] font-black uppercase tracking-[0.2em] shadow-lg shadow-primary/20 whitespace-nowrap"
                              >
                                Demo
                              </button>
                           )}
                           <span className="text-white/30 text-[9px] font-black uppercase tracking-[0.2em] whitespace-nowrap">
                             {activeMobileInfo === f.id ? 'Close' : 'Info'}
                           </span>
                        </div>
                      </div>
                    </FloatingCard>
                  </motion.button>
                ))}
              </motion.div>

              <AnimatePresence>
                {activeMobileInfo && MOBILE_INFO[activeMobileInfo] && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: 'auto' }}
                    exit={{ opacity: 0, y: -10, height: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden mt-3"
                  >
                    <div className="rounded-[28px] border border-white/10 bg-black/55 backdrop-blur-xl px-5 py-4 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.5)]">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <span className="w-8 h-8 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center">
                            {MOBILE_INFO[activeMobileInfo].icon}
                          </span>
                          <span className="text-[10px] font-black uppercase tracking-[0.25em] text-white/80">
                            {MOBILE_INFO[activeMobileInfo].detailsTitle}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          {MOBILE_INFO[activeMobileInfo].hasDemo && (
                            <button
                              type="button"
                              onClick={() => setIsVideoModalOpen(true)}
                              className="h-9 px-4 rounded-2xl bg-primary text-white text-[9px] font-black uppercase tracking-[0.25em] hover:bg-primary-dark transition-all active:scale-95"
                            >
                              Demo
                            </button>
                          )}
                          <Link
                            to="/shop"
                            className="h-9 px-4 rounded-2xl bg-white/10 border border-white/10 text-white text-[9px] font-black uppercase tracking-[0.25em] hover:bg-white/15 transition-all active:scale-95 inline-flex items-center"
                          >
                            {t('view_product') || 'View product'}
                          </Link>
                        </div>
                      </div>
                      <ul className="mt-3 space-y-2">
                        {(MOBILE_INFO[activeMobileInfo].details || []).map((detail) => (
                          <li key={detail} className="text-[11px] font-bold text-white/70 leading-snug flex gap-2">
                            <span className="text-primary mt-[2px]">•</span>
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Headline & CTAs */}
        <div className="text-center w-full px-4 mb-1 md:mb-2">
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-1.5 mb-2 px-3 py-1 bg-primary/5 rounded-full border border-primary/20 text-primary text-[9px] font-black uppercase tracking-[0.2em]">
            <Sparkles size={12} className="animate-pulse" /> THE FUTURE OF RESTORATION
          </motion.div>

          <motion.h1 className="text-[22px] sm:text-2xl md:text-3xl lg:text-4xl font-black text-dark uppercase tracking-tighter leading-[1.1] mb-2 flex flex-wrap justify-center gap-y-1 gap-x-1.5 md:gap-x-3">
             {t('hero_title').split(' ').map((word, wIdx) => (
              <motion.span key={word} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: wIdx * 0.1, duration: 0.4 }}
                className={ (word === 'ÓXIDO.' || word === 'RUST.') ? 'text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#FF512F]' : 'text-dark'}>
                {word}
              </motion.span>
            ))}
          </motion.h1>

          <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-2 mb-4 px-2 w-full">
            {[
              { i: <Check size={12} strokeWidth={3} iconBg="bg-green-500/10 text-green-600" />, t: t('simple_application') || 'SIMPLE APPLICATION', c: 'border-green-100/50 bg-green-50/30' },
              { i: <ShieldCheck size={12} iconBg="bg-dark/10 text-dark" />, t: t('warranty_label') || '10 YEAR WARRANTY', c: 'border-dark/5 bg-dark/5 shadow-sm' },
              { i: <Zap size={12} iconBg="bg-primary/10 text-primary" />, t: t('industrial_quality') || 'INDUSTRIAL QUALITY', c: 'border-primary/10 bg-primary/5 shadow-sm shadow-primary/5' },
            ].map((f, i) => (
              <div key={i} className={`flex items-center gap-2 border-2 ${f.c} py-1.5 px-3.5 rounded-xl font-black text-[9px] uppercase tracking-[0.15em] text-dark shadow-sm`}>
                <div className={`p-1 rounded-md ${f.iconBg}`}>{f.i}</div> {f.t}
              </div>
            ))}
          </motion.div>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-2.5 mb-4">
            <Link to="/shop" className="relative h-12 px-8 sm:px-9 flex items-center justify-center gap-2.5 bg-gradient-to-r from-primary via-[#FF512F] to-primary bg-[length:200%_auto] hover:bg-right text-white rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-lg active:scale-95 transition-all duration-500 group border border-white/20">
              {t('view_products')} <ArrowRight size={16} />
            </Link>
            <button onClick={() => setIsVideoModalOpen(true)} className="relative h-12 px-8 sm:px-9 flex items-center justify-center gap-2.5 bg-white hover:bg-dark text-dark hover:text-white rounded-full text-[10px] font-black uppercase tracking-[0.2em] border-2 border-dark transition-all duration-500 active:scale-95 group">
              <Play size={16} fill="currentColor" className="mr-0.5" /> {t('watch_demo')}
            </button>
          </div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="flex flex-col items-center gap-2">
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[9px] font-black text-gray-500 uppercase tracking-widest border-t border-gray-100 pt-3">
              <span className="flex items-center gap-1"><ShieldCheck size={14} className="text-primary" /> 10 YEAR WARRANTY</span>
            </div>
          </motion.div>
        </div>

      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {isVideoModalOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/95 backdrop-blur-2xl">
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-5xl aspect-video rounded-[2rem] overflow-hidden shadow-[0_0_100px_rgba(224,123,42,0.3)] bg-dark border border-white/10">
              <button onClick={() => setIsVideoModalOpen(false)}
                className="absolute top-6 right-6 z-50 p-4 bg-white/10 hover:bg-white/20 text-white rounded-2xl active:scale-90 transition-all border border-white/10">
                <X size={24} />
              </button>
              <video autoPlay controls className="w-full h-full object-contain">
                <source src={DEMO_VIDEO} type="video/mp4" />
              </video>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Hero;
