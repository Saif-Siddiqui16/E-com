import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Zap, Target } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const GATE_COMPARISON_IMG = '/assets/ai-hero-transformation.png';

const BeforeAfter = () => {
  const { t } = useLanguage();
  const [sliderPos, setSliderPos] = useState(50);

  const handleSliderChange = (e) => {
    setSliderPos(e.target.value);
  };

  return (
    <section id="usage" className="py-2 bg-white relative overflow-hidden">
      {/* Visual background details */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container-custom relative z-10">
        <div className="bg-dark rounded-[32px] p-4 md:p-6 relative overflow-hidden flex flex-col lg:flex-row items-center gap-4 lg:gap-8 mx-auto max-w-6xl">
          {/* Internal dark-themed effects */}
          <div className="absolute top-0 right-0 w-[400px] h-full bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
          
          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 space-y-2"
          >
            <div className="section-tag bg-white/5 border-white/10 text-white mb-2 py-1 px-3 text-[9px]">{t('real_transformation')}</div>
            <h2 className="text-2xl md:text-3xl font-black text-white leading-tight mb-2">
              {t('professional_results')?.split(' Results ')[0]} <span className="text-primary italic">{t('professional_results')?.includes('Results') ? 'Results' : ''}</span> <br />
              {t('professional_results')?.split(' Results ')[1] || t('professional_results')?.split(' Resultados ')[1] || ''}
            </h2>
            <p className="text-white/40 text-[11px] leading-relaxed max-w-lg mb-4">
              {t('transformation_desc')}
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-white/5">
              {[
                { icon: <Zap size={18} className="text-primary" />, title: t('direct_app_title'), desc: t('direct_app_desc') },
                { icon: <Target size={18} className="text-primary" />, title: t('perfect_finish_title'), desc: t('perfect_finish_desc') },
              ].map((item, i) => (
                <div key={i} className="bg-white/5 p-4 rounded-xl border border-white/10 flex flex-col gap-2 shadow-sm">
                  <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">{item.icon}</div>
                  <h4 className="font-black text-white text-[10px] uppercase tracking-widest leading-none">{item.title}</h4>
                  <p className="text-white/40 text-[9px] font-bold leading-tight">{item.desc}</p>
                </div>
              ))}
            </div>
            
            <div className="pt-2 flex items-center gap-4">
               <a 
                href="#product" 
                onClick={e => {
                  e.preventDefault();
                  document.getElementById('product')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-primary py-3 text-[10px]"
              >
                {t('try_now')}
              </a>
            </div>
          </motion.div>

          {/* Before/After Slider Side (Unique Responsive AI visual) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 1 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            className="flex-[1.1] w-full max-w-lg"
          >
            <div className="relative aspect-[4/3] rounded-[24px] overflow-hidden shadow-2xl border border-white/10 select-none group">
              {/* Image background is the AI visual */}
              {/* Base Layer (After state - Polished Metal) */}
              <div 
                className="absolute inset-0"
                style={{ 
                  backgroundImage: `url(${GATE_COMPARISON_IMG})`,
                  backgroundSize: '200% 100%',
                  backgroundPosition: 'right center'
                }}
              >
                {/* Overlay Layer (Before state - Rust) */}
                <div 
                  className="absolute inset-0"
                  style={{ 
                    backgroundImage: `url(${GATE_COMPARISON_IMG})`,
                    backgroundSize: '200% 100%',
                    backgroundPosition: 'left center',
                    clipPath: `inset(0 ${100 - sliderPos}% 0 0)` 
                  }}
                />
              </div>

              {/* Slider UI Control Overlay (Interactive) */}
              <div className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center">
                 <div 
                    className="absolute inset-y-0 w-1 bg-white shadow-[0_0_20px_rgba(255,255,255,0.5)] transition-all"
                    style={{ left: `${sliderPos}%` }}
                 >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-[#111] rounded-full shadow-2xl flex items-center justify-center gap-1 border-4 border-white pointer-events-auto cursor-col-resize hover:scale-105 active:scale-95 transition-all text-white z-50">
                       <ChevronLeft size={20} />
                       <ChevronRight size={20} />
                    </div>
                 </div>
              </div>

              {/* Slider Labels */}
              <div className="absolute bottom-10 left-10 z-30 pointer-events-none transition-all duration-500" style={{ opacity: sliderPos < 20 ? 0 : 1 }}>
                 <span className="bg-dark/40 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-[0.4em] px-5 py-2.5 rounded-full border border-white/10 shadow-xl">{t('before')}</span>
              </div>
              <div className="absolute bottom-10 right-10 z-30 pointer-events-none transition-all duration-500" style={{ opacity: sliderPos > 80 ? 0 : 1 }}>
                 <span className="bg-primary shadow-xl shadow-primary/40 text-white text-[10px] font-black uppercase tracking-[0.4em] px-5 py-2.5 rounded-full border border-primary">{t('after')}</span>
              </div>

              {/* Hover indicator (Interactive Instruction) */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                 <span className="text-white font-black text-xs uppercase tracking-[0.6em] border-2 border-white/40 px-10 py-5 rounded-3xl backdrop-blur-sm -rotate-3 text-center">{t('slide')}</span>
              </div>

              {/* The Actual Input Control */}
              <input
                type="range"
                min="0"
                max="100"
                value={sliderPos}
                onChange={handleSliderChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-col-resize z-40"
                aria-label="Comparison slider"
              />
            </div>
            
            <p className="mt-4 text-center text-white/30 text-[8px] font-black uppercase tracking-widest leading-relaxed">
              {t('transformation_caption')}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;
