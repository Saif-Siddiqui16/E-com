import React from 'react';
import { motion } from 'framer-motion';
import { Play, Sparkles, ShieldCheck } from 'lucide-react';
import Logo from './Logo';
import { useLanguage } from '../context/LanguageContext';

const VideoShowcase = () => {
  const { t } = useLanguage();
  const videos = [
    { src: '/assets/v-1.mp4', title: t('v_fence') },
    { src: '/assets/v-2.mp4', title: t('v_industrial') },
    { src: '/assets/v-3.mp4', title: t('v_gate') },
    { src: '/assets/v-4.mp4', title: t('v_furniture') },
    { src: '/assets/v-5.mp4', title: t('v_roof') },
  ];

  return (
    <section className="py-10 bg-white overflow-hidden">
      <div className="container-custom">
        
        {/* Header */}
        <div className="text-center mb-10 px-4 flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/5 rounded-full border border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-4"
          >
            <Sparkles size={14} className="animate-pulse" /> {t('magic_in_motion')}
          </motion.div>
          
          <h2 className="text-3xl md:text-5xl font-black text-dark uppercase tracking-tighter leading-tight mb-6 max-w-4xl mx-auto">
            {t('apply_gently_title')?.split(' GENTLY ')[0] || t('apply_gently_title')?.split(' SUAVEMENTE ')[0]} <span className="text-primary italic">{t('apply_gently_title')?.includes('GENTLY') ? 'GENTLY' : t('apply_gently_title')?.includes('SUAVEMENTE') ? 'SUAVEMENTE' : ''}</span> {t('apply_gently_title')?.split(' GENTLY ')[1] || t('apply_gently_title')?.split(' SUAVEMENTE ')[1] || ''} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#FF512F]">{t('apply_gently_subtitle')}</span>
          </h2>
          
          <p className="text-gray-400 text-xs md:text-sm font-bold uppercase tracking-widest leading-relaxed max-w-2xl mx-auto">
            {t('witness_transformation')}
          </p>
        </div>

        {/* Video Grid - Balanced with Flex Wrap for Centered Bottom Row */}
        <div className="flex flex-wrap justify-center gap-8 px-4 max-w-[1440px] mx-auto">
          {videos.map((video, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative group rounded-[2.5rem] overflow-hidden bg-dark border-4 border-white shadow-2xl cursor-pointer aspect-video w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.33%-1.5rem)] min-w-[300px]"
            >
              <video 
                autoPlay 
                loop 
                muted 
                playsInline 
                className={`w-full h-full object-cover ${idx === 2 ? 'object-top' : 'object-center'}`}
              >
                <source src={video.src} type="video/mp4" />
              </video>

              {/* Glass Overlay on Hover */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6">
                 <div className="flex items-center gap-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center shadow-xl shadow-primary/40 ring-4 ring-white/20">
                       <Play size={20} fill="currentColor" className="ml-1" />
                    </div>
                    <div>
                       <span className="block text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-1">OXIDUR® TECH</span>
                       <span className="block text-lg font-black text-white uppercase tracking-tight">{video.title}</span>
                    </div>
                 </div>
              </div>

              {/* Badge */}
              <div className="absolute top-6 left-6 px-4 py-2 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 flex items-center gap-2 group-hover:bg-primary/90 transition-colors">
                 <ShieldCheck size={14} className="text-white" />
                 <span className="text-[10px] font-black text-white uppercase tracking-widest">{t('real_case')}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default VideoShowcase;
