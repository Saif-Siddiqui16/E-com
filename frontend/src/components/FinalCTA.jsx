import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Star, Zap, CheckCircle2, Truck, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const HERO_IMG = '/assets/worksite-official.png';

const FinalCTA = () => {
    const { t } = useLanguage();
   return (
      <section className="py-4 md:py-6 bg-white border-t border-gray-100 relative overflow-hidden">
         {/* Background visual decorations */}
         <div className="absolute top-0 right-0 w-[600px] h-full bg-primary/5 rounded-full blur-[140px] translate-x-1/4 pointer-events-none" />
         <div className="absolute bottom-0 left-0 w-[300px] h-full bg-primary/5 rounded-full blur-[100px] -translate-x-1/4 pointer-events-none" />

         <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="container-custom max-w-4xl relative z-10 mx-auto px-4"
         >
            <div className="bg-dark border border-white/10 rounded-[32px] p-6 md:p-8 shadow-2xl relative overflow-hidden group">
               <div className="grid lg:grid-cols-2 gap-8 items-center">

                   {/* Content side */}
                    <motion.div
                       initial={{ opacity: 0, x: -20 }}
                       whileInView={{ opacity: 1, x: 0 }}
                       viewport={{ once: true }}
                       className="space-y-4"
                    >
                       <div className="flex items-center gap-3">
                          <div className="section-tag bg-primary border-primary text-white mb-0 py-1 px-3 text-[9px]">{t('last_chance')}</div>
                       </div>

                       <h2 className="text-2xl md:text-4xl font-black text-white leading-none tracking-tight uppercase mb-2">
                          {t('final_cta_title_part1') || 'Order now and'} <br />
                          <span className="text-primary tracking-tighter">{t('final_cta_title_part2') || 'protect your metals'}</span> <br />
                          {t('final_cta_title_part3') || 'forever.'}
                       </h2>

                       <p className="text-white/80 text-[11px] font-bold uppercase leading-relaxed max-w-sm tracking-widest">
                          {t('final_cta_desc')}
                       </p>

                      <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                          <a
                             href="#product"
                             onClick={e => {
                                e.preventDefault();
                                document.getElementById('product')?.scrollIntoView({ behavior: 'smooth' });
                             }}
                             className="w-full sm:w-auto h-14 px-10 bg-primary hover:bg-[#E07B2A] text-white rounded-full text-[11px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 shadow-xl shadow-primary/20 active:scale-95 transition-all group"
                          >
                             {t('want_oxidur')} <ShoppingCart size={18} />
                          </a>
                          <div className="flex items-center gap-3">
                             <div className="flex flex-col">
                                <span className="text-white font-black text-[10px] uppercase tracking-tight leading-none mb-1">{t('sales_count_stat')}</span>
                               <span className="flex items-center gap-1">
                                  {[1, 2, 3, 4, 5].map(v => <Star key={v} size={8} className="text-primary fill-primary" />)}
                               </span>
                            </div>
                         </div>
                      </div>

                        <div className="grid grid-cols-4 gap-4 pt-6 border-t border-white/5">
                           {[
                              { i: <ShieldCheck size={16} />, t: t('warranty_stat') },
                              { i: <Truck size={16} />, t: t('free_label') },
                              { i: <Zap size={16} />, t: t('fast_shipping_label_short') },
                              { i: <CheckCircle2 size={16} />, t: t('secure_payment_short') },
                           ].map((v, i) => (
                             <div key={i} className="flex flex-col items-center gap-2 opacity-100">
                                <div className="text-primary">{v.i}</div>
                                <span className="text-[10px] font-black uppercase text-white tracking-widest leading-none">{v.t}</span>
                             </div>
                          ))}
                       </div>
                   </motion.div>

                   {/* Visual side */}
                   <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      className="relative hidden lg:block"
                   >
                      <img
                         src={HERO_IMG}
                         alt="OXIDUR anti-rust paint kit direct on rust"
                         className="max-w-[240px] h-auto drop-shadow-[0_25px_50px_rgba(0,0,0,0.8)] mx-auto"
                         loading="lazy"
                      />
                   </motion.div>
                </div>
            </div>
         </motion.div>
      </section>
   );
};

export default FinalCTA;
