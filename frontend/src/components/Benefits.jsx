import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Droplets, Heart, ArrowRight, Check, Target, Droplet } from 'lucide-react';
import Logo from './Logo';
import { useLanguage } from '../context/LanguageContext';

const Benefits = () => {
  const { t, language } = useLanguage();

  const benefits = [
    {
      icon: <ShieldCheck size={32} />,
      title: t('durability'),
      desc: t('benefit_durability_desc'),
      color: 'bg-primary/10 text-primary border-primary/20 hover:bg-primary hover:text-white',
      delay: 0.1
    },
    {
      icon: <Zap size={32} />,
      title: t('benefit_drying_title'),
      desc: t('benefit_drying_desc'),
      color: 'bg-amber-100 text-amber-700 border-amber-200 hover:bg-amber-500 hover:text-white',
      delay: 0.2
    },
    {
      icon: <Droplets size={32} />,
      title: t('benefit_water_title'),
      desc: t('benefit_water_desc'),
      color: 'bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-500 hover:text-white',
      delay: 0.3
    },
    {
      icon: <Heart size={32} />,
      title: t('benefit_rust_title'),
      desc: t('benefit_rust_desc'),
      color: 'bg-green-100 text-green-700 border-green-200 hover:bg-green-500 hover:text-white',
      delay: 0.4
    }
  ];

  return (
    <section className="py-8 md:py-10 bg-[#FAFAFA] border-t border-gray-100 relative overflow-hidden">
      {/* Background visual detail */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="container-custom relative z-10"
      >
        <div className="text-center mb-10 md:mb-12 flex flex-col items-center">
          <div className="section-tag mx-auto mb-3">{t('why_choose') || 'WHY CHOOSE OXIDUR®?'}</div>
          <h2 className="text-3xl md:text-5xl font-black text-dark uppercase tracking-tighter leading-none mb-3">
             {t('finished_projects_label')} <br /> 
            <span className="text-primary">{t('finished_proyects_span_label')}</span>
          </h2>
          <p className="max-w-2xl mx-auto text-gray-400 text-xs md:text-sm uppercase font-black tracking-widest mb-4">
            {t('unique_formula') || 'Unique formula capable of molecularly penetrating rust and stopping its progress.'}
          </p>
          
          <div className="flex items-center justify-center gap-3 opacity-40">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map(v => <div key={v} className="w-6 h-6 rounded-full border border-white bg-gray-100 flex items-center justify-center font-black text-[6px] text-gray-400 shadow-sm">MP</div>)}
            </div>
            <span className="text-[8px] font-black text-dark uppercase tracking-[0.2em]">{t('secure_payment')}</span>
          </div>
        </div>

        <div className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {benefits.map((benefit, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: benefit.delay + 0.2, duration: 0.5 }}
              className={`p-6 rounded-[32px] border-2 transition-all duration-500 flex flex-col items-start group select-none hover:shadow-2xl hover:shadow-black/5 hover:-translate-y-2 cursor-default ${benefit.color}`}
            >
              <div className="mb-4 p-3 rounded-xl bg-white/20 backdrop-blur-sm shadow-sm transition-transform group-hover:scale-110 group-hover:rotate-6">
                {benefit.icon}
              </div>
              <h3 className="text-base md:text-lg font-black mb-1.5 uppercase tracking-tighter leading-tight">{benefit.title}</h3>
              <p className="text-[11px] font-bold opacity-60 leading-relaxed mb-4">{benefit.desc}</p>

              <div className="mt-auto pt-4 border-t border-white/10 w-full flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-[9px] font-black uppercase tracking-widest leading-none">{t('details')}</span>
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center hover:scale-110 transition-transform"><ArrowRight size={12} /></div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-10 bg-dark rounded-[40px] p-6 md:p-8 lg:p-10 relative overflow-hidden group shadow-2xl"
        >
          <div className="absolute top-0 right-0 w-[400px] h-full bg-primary/10 rounded-full blur-[80px] translate-x-1/2 pointer-events-none" />

          <div className="relative z-10 grid lg:grid-cols-2 gap-8 items-center text-center lg:text-left">
            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-black text-white tracking-tighter leading-tight italic">{t('testimonial_quote')}</h3>
              <div className="flex items-center justify-center lg:justify-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 border border-primary/40 flex items-center justify-center font-black text-primary text-base shadow-lg">HP</div>
                <div className="flex flex-col text-white text-left">
                  <span className="font-black text-base leading-tight uppercase tracking-tight">Hernán Pereyra</span>
                  <span className="text-[9px] font-bold text-primary uppercase tracking-widest">{t('pro_constructor')}</span>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 md:p-8 rounded-[32px] space-y-6">
              <div className="flex items-center gap-3">
                <Target className="text-primary" size={18} />
                <span className="text-[9px] font-black text-white uppercase tracking-widest pt-1">{t('specifications')}</span>
              </div>

              <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                {[
                  { l: t('yield'), v: t('yield_val') },
                  { l: t('drying_time'), v: t('drying_val') },
                  { l: t('resistance'), v: t('resistance_val') },
                  { l: t('dilution'), v: t('dilution_val') },
                ].map((item, idx) => (
                  <div key={idx} className="flex flex-col gap-0.5 border-l-2 border-primary/20 pl-4">
                    <span className="text-[9px] font-bold text-white/30 uppercase tracking-widest">{item.l}</span>
                    <span className="text-sm font-black text-white">{item.v}</span>
                  </div>
                ))}
              </div>

              <a
                href="#offers"
                onClick={e => {
                  e.preventDefault();
                  const el = document.getElementById('offers');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full btn-primary py-4 rounded-xl flex items-center justify-center gap-3 active:scale-95 transition-all text-xs shadow-xl shadow-primary/20"
              >
                {t('view_special_offers_btn')} <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Benefits;
