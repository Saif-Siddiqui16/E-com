import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const StarRow = ({ count = 5 }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: count }).map((_, i) => (
      <Star key={i} size={14} className="text-primary fill-primary" />
    ))}
  </div>
);

const Testimonials = () => {
  const { t } = useLanguage();
  
  const REVIEWS = [
    {
      id: 1,
      name: 'Marcos Villanueva',
      role: t('role_blacksmith'),
      initials: 'MV',
      color: 'bg-amber-500',
      rating: 5,
      text: t('rev1_text'),
      product: t('pro_master_pack_label'),
      verified: true,
      city: 'Buenos Aires'
    },
    {
      id: 2,
      name: 'Florencia Medina',
      role: t('role_owner'),
      initials: 'FM',
      color: 'bg-rose-500',
      rating: 5,
      text: t('rev2_text'),
      product: t('oxidur_duo_pack_label'),
      verified: true,
      city: 'Córdoba'
    },
    {
      id: 3,
      name: 'Diego Fernández',
      role: t('role_construction'),
      initials: 'DF',
      color: 'bg-blue-500',
      rating: 5,
      text: t('rev3_text'),
      product: 'OXIDUR® 1L Black',
      verified: true,
      city: 'Rosario'
    },
    {
      id: 4,
      name: 'Valentina Cruz',
      role: t('role_designer'),
      initials: 'VC',
      color: 'bg-purple-500',
      rating: 5,
      text: t('rev4_text'),
      product: 'OXIDUR® 4L Grey',
      verified: true,
      city: 'Mendoza'
    },
    {
      id: 5,
      name: 'Roberto Sánchez',
      role: t('role_master_builder'),
      initials: 'RS',
      color: 'bg-teal-500',
      rating: 5,
      text: t('rev5_text'),
      product: t('pro_master_pack_label'),
      verified: true,
      city: 'La Plata'
    },
  ];

  const STATS = [
    { value: '+12,000', label: t('happy_customers_stat') },
    { value: '4.9/5', label: t('average_rating_stat') },
    { value: t('warranty_stat'), label: t('warranty_stat_label') || t('warranty') },
    { value: '98%', label: t('repurchase_rate_stat') },
  ];

  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const intervalRef = useRef(null);

  const startAutoPlay = () => {
    intervalRef.current = setInterval(() => {
      setDirection(1);
      setActiveIdx(prev => (prev + 1) % REVIEWS.length);
    }, 5000);
  };

  useEffect(() => {
    startAutoPlay();
    return () => clearInterval(intervalRef.current);
  }, []);

  const go = (dir) => {
    clearInterval(intervalRef.current);
    setDirection(dir);
    setActiveIdx(prev => (prev + dir + REVIEWS.length) % REVIEWS.length);
    startAutoPlay();
  };

  const review = REVIEWS[activeIdx];

  return (
    <section className="py-4 md:py-6 bg-[#FAFAFA] border-t border-gray-100 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[100px] pointer-events-none -translate-x-1/4" />

      <div className="container-custom relative z-10 max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-4"
        >
          <h2 className="text-3xl md:text-5xl font-black text-dark uppercase tracking-tighter leading-none mb-2">
            {t('finished_projects_label')} <br />
            <span className="text-primary">{t('finished_proyects_span_label')}</span>
          </h2>
          <div className="flex items-center justify-center gap-2 mt-2">
            <StarRow />
            <span className="text-[10px] font-black text-dark/40 uppercase tracking-widest">{t('average_stats')}</span>
          </div>
        </motion.div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
          {STATS.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-xl p-3 md:p-4 border border-gray-100 shadow-sm text-center hover:shadow-lg transition-all hover:-translate-y-1 group"
            >
              <div className="text-2xl md:text-3xl font-black text-primary tracking-tighter leading-none mb-0.5 group-hover:scale-110 transition-transform">{stat.value}</div>
              <div className="text-[8px] md:text-[9px] font-black text-dark/40 uppercase tracking-widest">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Main Testimonial Carousel */}
        <div className="relative max-w-6xl mx-auto">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeIdx}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -60 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white rounded-[36px] p-8 md:p-12 border border-gray-100 shadow-xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[60px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />

              {/* Quote Icon */}
              <div className="absolute top-8 right-8 text-primary/10">
                <Quote size={80} />
              </div>

              <div className="relative z-10">
                <div className="flex items-start gap-6 mb-6">
                  {/* Avatar */}
                  <div className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl ${review.color} flex items-center justify-center font-black text-2xl text-white flex-shrink-0 shadow-lg`}>
                    {review.initials}
                  </div>
                  <div className="flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-1">
                      <h4 className="text-dark font-black text-lg uppercase tracking-tight">{review.name}</h4>
                      {review.verified && (
                        <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[8px] font-black uppercase tracking-widest rounded-full border border-green-200">✓ {t('verified_purchase')}</span>
                      )}
                    </div>
                    <p className="text-[10px] font-black text-dark/40 uppercase tracking-widest">{review.role} · {review.city}</p>
                    <div className="mt-2">
                      <StarRow count={review.rating} />
                    </div>
                  </div>
                </div>

                <blockquote className="text-dark text-base md:text-xl font-bold leading-relaxed mb-6 tracking-tight">
                  {review.text}
                </blockquote>

                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <span className="text-[9px] font-black text-dark/30 uppercase tracking-widest">{t('product_label')}</span>
                  <span className="text-[10px] font-black text-primary uppercase tracking-widest bg-primary/5 px-3 py-1 rounded-full border border-primary/10">{review.product}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6">
            {/* Dots */}
            <div className="flex gap-2 items-center">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { clearInterval(intervalRef.current); setDirection(i > activeIdx ? 1 : -1); setActiveIdx(i); startAutoPlay(); }}
                  className={`transition-all duration-300 rounded-full ${i === activeIdx ? 'w-8 h-2.5 bg-primary' : 'w-2.5 h-2.5 bg-gray-200 hover:bg-gray-300'}`}
                />
              ))}
            </div>

            {/* Arrow buttons */}
            <div className="flex gap-2">
              <button onClick={() => go(-1)} className="w-11 h-11 rounded-2xl bg-white border border-gray-200 flex items-center justify-center text-dark hover:bg-dark hover:text-white hover:border-dark transition-all active:scale-90">
                <ChevronLeft size={18} />
              </button>
              <button onClick={() => go(1)} className="w-11 h-11 rounded-2xl bg-primary text-white flex items-center justify-center hover:bg-primary/90 transition-all active:scale-90 shadow-lg shadow-primary/20">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Mini review row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          {REVIEWS.slice(0, 3).map((r, i) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`p-5 rounded-2xl border cursor-pointer transition-all hover:shadow-md hover:-translate-y-1 ${activeIdx === i ? 'border-primary/30 bg-primary/5' : 'border-gray-100 bg-white'}`}
              onClick={() => { clearInterval(intervalRef.current); setDirection(i > activeIdx ? 1 : -1); setActiveIdx(i); startAutoPlay(); }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-9 h-9 rounded-xl ${r.color} flex items-center justify-center font-black text-sm text-white`}>{r.initials}</div>
                <div>
                  <p className="text-[11px] font-black text-dark uppercase tracking-tight">{r.name}</p>
                  <StarRow />
                </div>
              </div>
              <p className="text-[10px] font-bold text-gray-500 leading-relaxed line-clamp-2">{r.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
