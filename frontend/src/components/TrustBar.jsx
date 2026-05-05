import React from 'react';
import { motion } from 'framer-motion';
import { Truck, ShieldCheck, Zap, Droplets, Star, CheckCircle2, Package, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';



const TrustBar = () => {
  const { t } = useLanguage();
  
  const TRUST_ITEMS = [
    { icon: <Zap size={16} className="fill-current" />, text: t('free_shipping_nationwide') },
    { icon: <Star size={16} className="fill-current" />, text: t('happy_customers_count') },
    { icon: <Droplets size={16} className="fill-current" />, text: t('water_based_odorless') },
    { icon: <ShieldCheck size={16} className="fill-current" />, text: t('years_warranty') },
    { icon: <CheckCircle2 size={16} />, text: t('no_sanding_label') },
    { icon: <Truck size={16} className="fill-current" />, text: t('nationwide_shipping_label') },
    { icon: <Package size={16} />, text: t('permanent_stock_label') },
    { icon: <Award size={16} />, text: t('german_tech_label') },
  ];

  // Duplicate for seamless loop
  const ITEMS = [...TRUST_ITEMS, ...TRUST_ITEMS];

  return (
    <section className="py-0 bg-dark text-white relative overflow-hidden border-y border-white/5">
      {/* Top accent line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 pointer-events-none" />

      {/* Fade edges */}
      <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-dark to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-dark to-transparent z-10 pointer-events-none" />

      <div className="overflow-hidden py-4">
        <motion.div
          className="flex gap-0 whitespace-nowrap will-change-transform"
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {ITEMS.map((item, i) => (
            <div
              key={i}
              className="inline-flex items-center gap-2.5 px-8 text-white/80 flex-shrink-0 group border-r border-white/5"
            >
              <div className="text-primary group-hover:text-white transition-colors flex-shrink-0">
                {item.icon}
              </div>
              <span className="text-[11px] font-black uppercase tracking-[0.2em] group-hover:text-white transition-colors">
                {item.text}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TrustBar;
