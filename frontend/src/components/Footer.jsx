import React from 'react';
import { motion } from 'framer-motion';
import { 
  Instagram, Facebook, Twitter, Mail, 
  MapPin, Phone, ArrowUp, ChevronRight, Zap, Truck, ShieldCheck
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import { useLanguage } from '../context/LanguageContext';

// WhatsApp SVG Icon (official brand icon)
const WhatsAppIcon = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size} xmlns="http://www.w3.org/2000/svg">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

const SOCIALS = [
  { 
    Icon: Instagram, 
    href: 'https://www.instagram.com/oxidur', 
    label: 'Instagram', 
    hoverColor: 'hover:bg-gradient-to-br hover:from-purple-600 hover:via-pink-500 hover:to-orange-400',
    tooltip: 'instagram_tip'
  },
  { 
    Icon: Facebook, 
    href: 'https://www.facebook.com/oxidur', 
    label: 'Facebook', 
    hoverColor: 'hover:bg-[#1877F2]',
    tooltip: 'facebook_tip'
  },
  { 
    Icon: Twitter, 
    href: 'https://www.twitter.com/oxidur', 
    label: 'Twitter/X', 
    hoverColor: 'hover:bg-black',
    tooltip: 'twitter_tip'
  },
  { 
    Icon: WhatsAppIcon, 
    href: 'https://wa.me/541199331029?text=Hola%21%20Vi%20OXIDUR%C2%AE%20en%20la%20web%20y%20me%20gustar%C3%ADa%20consultar.', 
    label: 'WhatsApp', 
    hoverColor: 'hover:bg-[#25D366]',
    tooltip: 'whatsapp_tip'
  },
];

const SocialButton = ({ Icon, href, label, hoverColor, tooltip, index, t }) => (
  <motion.div
    className="relative group"
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.08, duration: 0.4 }}
  >
    {/* Tooltip */}
    <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none z-50 translate-y-1 group-hover:translate-y-0">
      <div className="bg-white text-dark text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg shadow-xl whitespace-nowrap">
        {t(tooltip)}
        <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-white" />
      </div>
    </div>

    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      whileHover={{ scale: 1.15, y: -3 }}
      whileTap={{ scale: 0.90 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      className={`w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 ${hoverColor} hover:text-white hover:border-transparent transition-colors shadow-lg shadow-black/20 cursor-pointer`}
    >
      <Icon size={18} />
    </motion.a>
  </motion.div>
);

const Footer = () => {
  const { t } = useLanguage();
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A0A0A] pt-10 pb-6 text-white relative overflow-hidden font-sans">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute bottom-0 right-0 w-[600px] h-full bg-primary/5 rounded-full blur-[140px] translate-x-1/3 pointer-events-none" />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          
          {/* Brand + Socials */}
          <div className="space-y-3 xl:pr-4">
            <div className="cursor-pointer mb-1" onClick={scrollToTop}>
              <Logo textColor="text-white" />
            </div>
            <p className="text-white/60 text-[10px] font-bold uppercase leading-relaxed tracking-widest max-w-[280px]">
              {t('footer_tagline')}
            </p>

            {/* Social Buttons with WhatsApp */}
            <div className="flex gap-2 pt-1">
              {SOCIALS.map((social, i) => (
                <SocialButton key={social.label} index={i} t={t} {...social} />
              ))}
            </div>

            {/* Social label */}
            <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.3em]">
              {t('connect_us')}
            </p>
          </div>

          {/* Tienda Links */}
          <div className="space-y-5">
            <h4 className="text-[11px] font-black text-white/60 uppercase tracking-[0.4em]">{t('footer_store')}</h4>
            <nav className="flex flex-col gap-2.5">
              {[
                { l: t('footer_featured'), id: 'product', highlight: true },
                { l: t('footer_offers'), id: 'offers' },
                { l: t('footer_instructions'), id: 'how-to-use' },
              ].map(link => (
                <motion.a
                  key={link.id}
                  href={`/#${link.id}`}
                  onClick={e => { 
                    const el = document.getElementById(link.id);
                    if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth' }); }
                  }}
                  whileHover={{ x: 4 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  className={`flex items-center gap-2 font-black text-[11px] uppercase tracking-widest w-fit py-0.5 ${link.highlight ? 'text-primary hover:text-white' : 'text-white/60 hover:text-primary'} transition-colors`}
                >
                  <ChevronRight size={14} className={`${link.highlight ? 'text-white' : 'text-primary opacity-50'} transition-all`} />
                  {link.l}
                </motion.a>
              ))}
            </nav>
          </div>

          {/* Compañía Links */}
          <div className="space-y-5">
            <h4 className="text-[11px] font-black text-white/60 uppercase tracking-[0.4em]">{t('footer_company')}</h4>
            <nav className="flex flex-col gap-2.5">
              {[
                { l: t('footer_about'), p: '/' },
                { l: t('footer_policies'), p: '/' },
                { l: t('footer_warranty'), p: '/' },
                { l: t('admin'), p: '/admin', isSpecial: true },
              ].map(link => (
                <motion.div key={link.l} whileHover={{ x: 4 }} transition={{ type: 'spring', stiffness: 400, damping: 20 }}>
                  <Link
                    to={link.p}
                    onClick={scrollToTop}
                    className={`flex items-center gap-2 font-black text-[11px] uppercase tracking-widest w-fit py-0.5 cursor-pointer transition-colors ${link.isSpecial ? 'text-primary/70 hover:text-primary' : 'text-white/50 hover:text-white'}`}
                  >
                    <ArrowUp size={14} className="rotate-45 text-primary opacity-40 group-hover:opacity-100 transition-opacity" />
                    {link.l}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-[9px] font-black text-white/60 uppercase tracking-[0.4em]">{t('footer_contact')}</h4>
            <div className="space-y-2">
              {[
                { 
                  i: <Phone size={14} />, 
                  t: t('footer_sales_label'), 
                  v: '+54 11 9933-1029', 
                  link: 'https://wa.me/541199331029', 
                  highlight: true 
                },
                { 
                  i: <Mail size={14} />, 
                  t: t('footer_support_label'), 
                  v: 'hola@oxidur.com', 
                  link: 'mailto:hola@oxidur.com' 
                },
              ].map((c, i) => (
                <motion.a
                  key={i}
                  href={c.link}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.02, x: 2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  className={`flex gap-3 group cursor-pointer p-2 -m-2 rounded-xl transition-all ${c.highlight ? 'bg-primary/5 hover:bg-primary/10 border border-primary/20' : 'hover:bg-white/5 border border-transparent'}`}
                >
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all shadow-inner border shrink-0 ${c.highlight ? 'bg-primary text-white border-primary shadow-primary/20 scale-105' : 'bg-white/5 border-white/10 text-primary group-hover:bg-primary group-hover:text-white'}`}>
                    {c.i}
                  </div>
                  <div className="flex flex-col justify-center overflow-hidden">
                    <span className={`text-[7px] font-black uppercase tracking-[0.2em] leading-none mb-1 truncate ${c.highlight ? 'text-primary' : 'text-white/40 group-hover:text-white/60'}`}>
                      {c.t}
                    </span>
                    <span className={`text-[10px] font-black uppercase tracking-tight transition-colors truncate ${c.highlight ? 'text-white' : 'text-white/80 group-hover:text-white'}`}>
                      {c.v}
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider + Trust text */}
        <div className="w-full flex-col flex items-center justify-center pt-4 pb-4 border-t border-white/5 mt-4">
          <div className="flex flex-wrap items-center justify-center gap-3 text-[9px] font-black text-white/30 uppercase tracking-[0.4em]">
            <span>{t('footer_secure_purchase')}</span>
            <span className="w-1 h-1 rounded-full bg-primary/20" />
            <span>{t('footer_fast_shipping')}</span>
            <span className="w-1 h-1 rounded-full bg-primary/20" />
            <span>{t('footer_warranty')}</span>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-2 pb-4 flex flex-col lg:flex-row items-center w-full justify-between gap-4">
          <div className="flex flex-col lg:flex-row items-center gap-4 lg:gap-8">
            <div className="flex items-center gap-2">
              <span className="text-[9px] font-black text-white/70 uppercase tracking-[0.25em]">© {currentYear} OXIDUR®</span>
            </div>
            <div className="flex items-center gap-3 border-l border-white/10 pl-6 xl:pl-10 hidden lg:flex">
              <motion.div 
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
                whileTap={{ scale: 0.95 }}
                className="h-10 px-4 bg-white/5 rounded-xl border border-white/10 flex items-center gap-2.5 transition-all cursor-pointer hover:border-white/20"
              >
                <div className="w-5 h-5 bg-[#009EE3] rounded flex items-center justify-center font-black text-[7px] text-white">MP</div>
                <span className="text-[9px] font-black uppercase tracking-widest text-white/90">Mercado Pago</span>
              </motion.div>
              <div className="flex items-center gap-2 opacity-60">
                {['VISA', 'MASTER', 'AMEX'].map(card => (
                  <motion.div 
                    key={card} 
                    whileHover={{ scale: 1.05, opacity: 1, backgroundColor: 'rgba(255,255,255,0.1)' }}
                    whileTap={{ scale: 0.95 }}
                    className="h-10 px-3.5 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center font-black text-[9px] text-white/80 select-none uppercase tracking-widest cursor-pointer hover:text-white transition-all"
                  >
                    {card}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex flex-col items-end justify-center text-right hidden sm:flex border-r border-white/10 pr-6">
              <span className="text-[10px] font-black text-white/80 uppercase tracking-widest flex items-center gap-1.5 line-through decoration-primary opacity-30">
                {t('footer_standard_support')}
              </span>
              <span className="text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-1.5">
                <ShieldCheck size={12} className="text-primary" /> {t('footer_premium_protection')}
              </span>
            </div>

            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white shadow-xl shadow-primary/20 shrink-0"
              aria-label="Back to top"
            >
              <ArrowUp size={18} />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
