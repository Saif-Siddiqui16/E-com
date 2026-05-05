import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const INDUSTRIAL_IMG = '/assets/ai-worker-application.png';

const HowToUse = () => {
  const { t, language } = useLanguage();

  const steps = [
    {
      num: '01',
      title: t('step1_title') || 'BASIC CLEANING',
      desc: t('step1_desc') || 'Remove loose rust or peeling paint with a wire brush. No deep sanding required.',
    },
    {
      num: '02',
      title: t('step2_title') || 'MIXING',
      desc: t('step2_desc') || 'Shake the OXIDUR® container well. You can dilute up to 10% with water if necessary to facilitate application.',
    },
    {
      num: '03',
      title: t('step3_title') || 'DIRECT APPLICATION',
      desc: t('step3_desc') || 'Apply a generous first coat. Let dry for 2 to 4 hours before the second coat for total protection.',
    },
  ];

  return (
    <section id="how-to-use" className="py-4 md:py-6 bg-[#FAFAFA] border-t border-gray-100 relative overflow-hidden">
      {/* Background visual detail */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none translate-x-1/2 opacity-50" />
      
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="container-custom relative z-10 max-w-6xl mx-auto px-4"
      >
        <div className="grid lg:grid-cols-2 gap-4 lg:gap-6 items-center">
          
          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4 pr-0 lg:pr-8"
          >
            <div className="mb-6">
                <div className="section-tag mb-3 w-fit">{t('step_by_step') || 'STEP BY STEP'}</div>
                <h2 className="text-3xl md:text-5xl font-black text-dark uppercase tracking-tighter leading-tight mb-3">
                   {t('how_to_use_title')?.split(' ')[0]} <br />
                   <span className="text-primary">{t('clean_and_paint')}</span>
                </h2>
               <p className="max-w-md text-gray-500 text-xs uppercase font-black tracking-widest leading-relaxed">
                  {t('how_to_use_description')}
               </p>
            </div>

            <div className="space-y-6 relative mb-6">
              {/* Vertical line connector */}
              <div className="absolute left-6 top-8 bottom-8 w-[2px] bg-primary/10 hidden md:block" />
              
              {steps.map((step, i) => (
                <div key={i} className="flex gap-5 relative group">
                  <div className="w-12 h-12 bg-white rounded-2xl border border-gray-100 flex items-center justify-center font-black text-lg text-primary flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-all shadow-md z-10">
                    {step.num}
                  </div>
                  <div className="pt-1.5 flex-1">
                    <h4 className="text-sm font-black text-dark uppercase tracking-tight mb-1">{step.title}</h4>
                    <p className="text-gray-400 text-[10px] font-bold uppercase leading-tight max-w-[320px] tracking-widest">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4">
               <a 
                href="#product" 
                onClick={e => {
                  e.preventDefault();
                  document.getElementById('product')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-3 h-14 px-10 bg-primary text-white rounded-full text-xs font-black uppercase tracking-[0.2em] hover:bg-[#E07B2A] transition-all shadow-xl shadow-primary/20 border border-transparent hover:border-white/20 active:scale-95"
              >
                    {t('view_products')} <ChevronRight size={18} className="translate-x-1" />
              </a>
            </div>
          </motion.div>

          {/* Visual side (Image + Smaller Badge) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative lg:-ml-4"
          >
            <div className="relative aspect-[4/3] rounded-[48px] overflow-hidden shadow-2xl border border-primary/5 group">
              <img
                src={INDUSTRIAL_IMG}
                alt="Professional application of OXIDUR on rusty industrial roof"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms]"
                loading="lazy"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-8 text-white">
                 <p className="text-[10px] font-black tracking-tighter leading-tight uppercase opacity-90">{t('over_stretch_tip')}</p>
              </div>
            </div>

            {/* Badge */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-white rounded-full flex flex-col items-center justify-center border-4 border-primary shadow-2xl p-4 rotate-12 transition-transform hover:rotate-0 hidden xl:flex z-20">
               <span className="text-primary font-black text-3xl leading-none">100%</span>
               <span className="text-dark font-black text-[9px] uppercase tracking-tighter mt-1 text-center leading-none">{t('professional_formula_label').split(' ')[0]} <br /> {t('professional_formula_label').split(' ')[1]}</span>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default HowToUse;
