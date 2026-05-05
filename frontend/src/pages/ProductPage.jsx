import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingCart, Star, ShieldCheck, Zap, Droplets, 
  Check, Plus, Minus, ArrowLeft, 
  Truck, ArrowRight, Package, Lock, Award, ChevronRight,
  Quote, CheckCircle2, Info, RotateCcw, MessageSquare
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Logo from '../components/Logo';
import API from '../utils/api';

const P1 = '/assets/official-bucket.png';
const P2 = '/assets/paint-image2.jpeg';
const P3 = '/assets/paint-image3.jpeg';
const P4 = '/assets/paint-image4.jpeg';

const GALLERY = [P1, P2, P3, P4];

const COLORS = [
  { name: 'Satin Black', hex: '#1A1A1A' },
  { name: 'Silver Grey', hex: '#6B7280' },
  { name: 'Matte White', hex: '#F9FAFB', border: true },
  { name: 'Rust Brown', hex: '#5D4037' },
];

const TECH_SPECS = [
  { label: 'Performance', value: '12 m² / liter' },
  { label: 'Touch dry', value: '30 minutes' },
  { label: 'Final dry', value: '4 hours' },
  { label: 'Dilution', value: 'Water (max 10%)' },
  { label: 'Application', value: 'Brush / Roller / Spray' },
  { label: 'UV Resistance', value: 'High — outdoor' },
  { label: 'Coats', value: '2 coats recommended' },
  { label: 'Capacity', value: '1 Liter / 4 Liters' },
];

const REVIEWS = [
  {
    name: 'Marcos Villanueva', initials: 'MV', color: 'bg-amber-500',
    rating: 5, city: 'Buenos Aires',
    text: 'I tried a thousand products and OXIDUR® is the only one that really works without sanding. An incredible product.'
  },
  {
    name: 'Florencia Medina', initials: 'FM', color: 'bg-rose-500',
    rating: 5, city: 'Córdoba',
    text: 'My gates look like new. I did it myself in one afternoon without hiring anyone. Super easy.'
  },
  {
    name: 'Roberto Sánchez', initials: 'RS', color: 'bg-teal-500',
    rating: 5, city: 'La Plata',
    text: "I've been in construction for 20 years and I've never seen an enamel that grips active rust so well."
  },
];

const TABS = [
  { id: 'desc', label: 'Description', icon: <Info size={14} /> },
  { id: 'reviews', label: 'Reviews', icon: <MessageSquare size={14} /> },
  { id: 'shipping', label: 'Shipping and Returns', icon: <Truck size={14} /> },
];

const ProductPage = () => {
  const { addToCart, setIsCartOpen } = useCart();
  const navigate = useNavigate();
  const { id } = useParams();

  const [productData, setProductData] = useState(null);
  const [loading, setLoading] = useState(true);

  const [selectedSize, setSelectedSize] = useState('1 Liter');
  const [selectedColor, setSelectedColor] = useState('Satin Black');
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('desc');
  const [addedPopup, setAddedPopup] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
       try {
         const { data } = await API.get(`/products/${id}`);
         setProductData(data);
         if (data.sizes?.length) setSelectedSize(data.sizes[0]);
         if (data.colors?.length) setSelectedColor(data.colors[0]);
       } catch (error) {
         console.error('Error fetching product:', error);
       } finally {
         setLoading(false);
       }
    };
    if (id) fetchProduct();
  }, [id]);

  if (loading) {
     return <div className="min-h-screen pt-32 flex items-center justify-center font-bold text-gray-500 uppercase tracking-widest text-sm">Loading Product...</div>;
  }
  
  if (!productData) {
     return (
       <div className="min-h-screen pt-32 flex flex-col items-center justify-center text-center">
         <h2 className="text-xl font-black text-dark uppercase tracking-tighter mb-4">Product Not Found</h2>
         <Link to="/shop" className="btn-primary py-3 px-8 rounded-xl text-[10px]">Return to Store</Link>
       </div>
     );
  }

  // Always respect admin-configured product price (no frontend multipliers)
  const price = Number(productData.price) || 0;
  const oldPrice = Number(productData.oldPrice) || Math.round(price * 1.25);

  const handleAddToCart = () => {
    addToCart({
      id: `${productData._id || id}-${selectedSize.toLowerCase().replace(' ', '')}-${selectedColor.toLowerCase().replace(' ', '')}`,
      productId: productData._id || id,
      title: productData.name,
      price: price,
      quantity: qty,
      variant: selectedSize,
      color: selectedColor,
      image: productData.img || productData.images?.[0] || P1,
    });
    setAddedPopup(true);
    setTimeout(() => setAddedPopup(false), 3000);
    setIsCartOpen(true);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    setTimeout(() => navigate('/checkout'), 300);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="bg-white min-h-screen pt-24 sm:pt-28 md:pt-32 pb-24"
    >
      <div className="container-custom">
        {/* Breadcrumbs */}
        <nav className="mb-8 flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-gray-400 select-none">
           <Link to="/" className="hover:text-primary transition-colors">Home</Link>
           <ChevronRight size={12} className="opacity-30" />
           <span className="text-dark">{productData.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-20 items-start">
           {/* Visual Gallery */}
           <div className="space-y-6 lg:sticky lg:top-36">
              <div className="relative aspect-[3/4] sm:aspect-[4/5] rounded-[28px] md:rounded-[40px] bg-gray-50 overflow-hidden border border-gray-100 shadow-2xl group flex items-center justify-center">
                 <AnimatePresence mode="wait">
                    <motion.img
                       key={activeImg}
                       initial={{ opacity: 0, scale: 1.05 }}
                       animate={{ opacity: 1, scale: 1 }}
                       exit={{ opacity: 0, scale: 0.95 }}
                       transition={{ duration: 0.5 }}
                       src={productData.img || productData.images?.[activeImg] || GALLERY[activeImg]}
                       alt={productData.name}
                       className="w-full h-full object-contain p-8 md:p-12 drop-shadow-2xl"
                       onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://res.cloudinary.com/dzt6vj7vy/image/upload/v1712822450/paint-placeholder_o7p6vz.png';
                       }}
                    />
                 </AnimatePresence>
                 {/* Badge */}
                 <div className="absolute top-6 left-6 p-4 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl flex flex-col items-center border border-white/50">
                    <Award className="text-primary mb-1" size={20} />
                    <span className="text-[10px] font-black uppercase text-dark opacity-40 leading-none mt-1">ORIGINAL</span>
                 </div>
                 {/* Sale badge */}
                 <div className="absolute top-6 right-6 bg-primary text-white text-[9px] font-black uppercase px-3 py-1.5 rounded-full tracking-widest shadow-lg">
                   SALE -25%
                 </div>
              </div>

              {/* Thumbnails */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                 {GALLERY.map((img, i) => (
                    <button
                       key={i}
                       onClick={() => setActiveImg(i)}
                       className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all p-1 bg-white ${
                          activeImg === i ? 'border-primary shadow-lg scale-105' : 'border-gray-100 hover:border-gray-200'
                       }`}
                    >
                       <img src={img} alt="" className="w-full h-full object-cover rounded-xl" />
                    </button>
                 ))}
              </div>

              {/* Trust badges row */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {[
                  { icon: <Lock size={14} className="text-primary" />, text: 'Secure Payment' },
                  { icon: <Truck size={14} className="text-primary" />, text: '24h Shipping' },
                  { icon: <RotateCcw size={14} className="text-primary" />, text: 'Easy Return' },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center gap-1.5 p-3 bg-gray-50 rounded-xl border border-gray-100 text-center">
                    {item.icon}
                    <span className="text-[9px] font-black text-dark/50 uppercase tracking-widest leading-none">{item.text}</span>
                  </div>
                ))}
              </div>
           </div>

           {/* Content Detail */}
           <div className="flex flex-col">
              {/* Title & Rating */}
              <div className="mb-6">
                 <div className="flex items-center gap-2 mb-4">
                    <span className="inline-block px-3 py-1 bg-dark text-white text-[9px] font-black uppercase tracking-widest rounded-lg">OFFICIAL SALE</span>
                    <span className="text-green-600 text-[10px] font-black bg-green-50 px-3 py-1 rounded-full uppercase flex items-center gap-1.5 border border-green-200">
                       <Check size={12} /> In Stock
                    </span>
                 </div>
                 
                 <div className="flex items-center gap-2 mb-3">
                    {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={14} className="text-primary fill-current" />)}
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2 flex items-center gap-1">+1.2K Ratings</span>
                 </div>
                 
                 <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-dark uppercase tracking-tighter leading-[0.9] mb-4">
                    {productData.name.split(' ').map((word, i, arr) => 
                       i === arr.length - 1 ? <span key={i} className="text-primary">{word}</span> : <React.Fragment key={i}>{word} </React.Fragment>
                    )}
                 </h1>
                 
                 <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] leading-relaxed">
                    {productData.description || "The only paint that applies directly over rust without sanding or removing. Protects, decorates, and seals in one step."}
                 </p>
              </div>

              {/* Price & Config */}
              <div className="bg-white rounded-[32px] p-6 md:p-8 border border-gray-100 shadow-xl mb-8 relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[60px] pointer-events-none -translate-y-1/2 translate-x-1/4" />

                 <div className="relative z-10">
                   <div className="flex items-end gap-3 mb-6 pb-5 border-b border-gray-50">
                      <span className="text-4xl md:text-5xl font-black text-dark tracking-tighter leading-none">${price.toLocaleString()}</span>
                      <span className="text-lg text-gray-300 line-through font-bold mb-1">${oldPrice.toLocaleString()}</span>
                      <div className="ml-auto">
                         <span className="bg-orange-500 text-white text-[10px] font-black uppercase px-3 py-1 rounded-full">SAVE ${(oldPrice - price).toLocaleString()}</span>
                      </div>
                   </div>

                   <div className="space-y-6">
                      {/* Size Selector */}
                      <div>
                         <div className="flex justify-between items-center mb-3">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">SIZE:</label>
                            <span className="text-[9px] font-black text-primary uppercase tracking-widest">12 m²/liter</span>
                         </div>
                         <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            {(productData.sizes || []).map(sz => (
                               <button
                                  key={sz}
                                  onClick={() => setSelectedSize(sz)}
                                  className={`py-4 px-4 rounded-xl border-2 font-black text-[11px] uppercase tracking-widest transition-all ${
                                     selectedSize === sz
                                        ? 'border-primary bg-primary text-white shadow-lg shadow-primary/20'
                                        : 'border-gray-100 text-gray-400 hover:border-gray-200 bg-gray-50'
                                  }`}
                               >
                                 <span className="block">{sz}</span>
                               </button>
                            ))}
                         </div>
                      </div>

                      {/* Color Selector */}
                      <div>
                         <div className="flex justify-between items-center mb-3">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">COLOR:</label>
                            <span className="text-[10px] font-black text-dark/50 uppercase tracking-widest">{selectedColor}</span>
                         </div>
                         <div className="grid grid-cols-5 sm:grid-cols-6 gap-3">
                            {(productData.colors || COLORS).map(cl => {
                               const cName = typeof cl === "string" ? cl : cl.name;
                               const cHex = typeof cl === "string" ? "#1A1A1A" : cl.hex;
                               return (
                                 <button
                                    key={cName}
                                    onClick={() => setSelectedColor(cName)}
                                    title={cName}
                                    className={`aspect-square w-full rounded-xl border-2 transition-all flex items-center justify-center shadow-sm ${
                                       selectedColor === cName ? 'border-primary scale-110 shadow-lg shadow-primary/20' : 'border-gray-200 hover:border-gray-300'
                                    }`}
                                    style={{ backgroundColor: cHex }}
                                 >
                                    {selectedColor === cName && <Check size={20} className={cName === 'Matte White' ? 'text-dark' : 'text-white'} />}
                                 </button>
                               );
                            })}
                         </div>
                      </div>

                      {/* Qty & Buttons */}
                      <div className="pt-4 border-t border-gray-50">
                        <div className="flex items-center gap-3 mb-4">
                           <div className="flex items-center bg-gray-50 p-1.5 rounded-2xl border border-gray-100">
                              <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-10 flex items-center justify-center rounded-xl bg-white shadow-sm hover:bg-primary hover:text-white transition-all"><Minus size={16} /></button>
                              <span className="w-12 text-center font-black text-dark text-lg">{qty}</span>
                              <button onClick={() => setQty(qty + 1)} className="w-10 h-10 flex items-center justify-center rounded-xl bg-white shadow-sm hover:bg-primary hover:text-white transition-all"><Plus size={16} /></button>
                           </div>
                           <div className="flex flex-col ml-auto text-right">
                             <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Total:</span>
                             <span className="text-2xl font-black text-dark tracking-tighter">${(price * qty).toLocaleString()}</span>
                           </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-3">
                           <button 
                              onClick={handleAddToCart}
                              className="w-full bg-primary text-white py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-primary/90 transition-all active:scale-95 shadow-xl shadow-primary/20"
                           >
                              <ShoppingCart size={18} /> ADD TO CART
                           </button>
                           <button 
                              onClick={handleBuyNow}
                              className="w-full bg-dark text-white py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-black transition-all active:scale-95 shadow-xl shadow-black/20"
                           >
                              ⚡ BUY NOW
                           </button>
                        </div>
                      </div>
                   </div>
                 </div>
              </div>

              {/* Quick Benefits */}
              <div className="grid grid-cols-2 gap-3 mb-8">
                {[
                  { icon: <Zap size={15} className="text-primary" />, text: 'Free 24h shipping', bg: 'bg-primary/5 border-primary/15' },
                  { icon: <Check size={15} strokeWidth={3} className="text-green-600" />, text: 'No sanding needed', bg: 'bg-green-50 border-green-200' },
                  { icon: <ShieldCheck size={15} className="text-dark" />, text: '10 years warranty', bg: 'bg-dark/5 border-dark/10' },
                  { icon: <Droplets size={15} className="text-blue-500" />, text: 'Odorless water-based formula', bg: 'bg-blue-50 border-blue-200' },
                ].map((item, i) => (
                  <div key={i} className={`flex items-center gap-2.5 p-3 rounded-xl border-2 ${item.bg}`}>
                    <div className="flex-shrink-0">{item.icon}</div>
                    <span className="text-[10px] font-black text-dark uppercase tracking-widest leading-tight">{item.text}</span>
                  </div>
                ))}
              </div>

              {/* Tabs: Description / Reviews / Shipping */}
              <div className="border border-gray-100 rounded-[28px] overflow-hidden shadow-sm">
                {/* Tab Header */}
                <div className="flex border-b border-gray-100 bg-gray-50">
                  {TABS.map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex-1 flex items-center justify-center gap-2 py-4 text-[10px] font-black uppercase tracking-widest transition-all ${
                        activeTab === tab.id
                          ? 'bg-white text-primary border-b-2 border-primary shadow-sm'
                          : 'text-gray-400 hover:text-dark'
                      }`}
                    >
                      {tab.icon} {tab.label}
                    </button>
                  ))}
                </div>

                {/* Tab Content */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-6"
                  >
                    {activeTab === 'desc' && (
                      <div className="space-y-6">
                        <p className="text-gray-600 text-sm leading-relaxed">
                          <strong className="text-dark">OXIDUR® Anti-Rust Enamel</strong> is the professional solution to protect and beautify rusty metals without sanding or preparing the surface. Its advanced water-based formula molecularly penetrates the rust, stopping its advance and creating an ultra-resistant protective barrier with a satin finish of industrial grade.
                        </p>
                        <div className="space-y-2">
                          <h4 className="text-[10px] font-black text-dark uppercase tracking-widest mb-3">Ideal Uses</h4>
                          {['Gates and fences', 'Roofs and wires', 'Columns and iron structures', 'Garden furniture and pergolas', 'Roofs and sheets', 'Machinery and tools'].map((use, i) => (
                            <div key={i} className="flex items-center gap-2.5 text-[10px] font-bold text-gray-600 uppercase tracking-widest">
                              <CheckCircle2 size={14} className="text-primary flex-shrink-0" /> {use}
                            </div>
                          ))}
                        </div>

                        {/* Tech Specs */}
                        <div>
                          <h4 className="text-[10px] font-black text-dark uppercase tracking-widest mb-3">Technical Specifications</h4>
                          <div className="grid grid-cols-2 gap-2">
                            {TECH_SPECS.map((spec, i) => (
                              <div key={i} className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                                <span className="text-[8px] font-black text-dark/40 uppercase tracking-widest block mb-0.5">{spec.label}</span>
                                <span className="text-[11px] font-black text-dark">{spec.value}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === 'reviews' && (
                      <div className="space-y-4">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="text-center">
                            <div className="text-5xl font-black text-dark tracking-tighter">4.9</div>
                            <div className="flex gap-0.5 justify-center mt-1">
                              {[1,2,3,4,5].map(v => <Star key={v} size={12} className="text-primary fill-primary" />)}
                            </div>
                            <div className="text-[9px] font-black text-gray-400 uppercase tracking-widest mt-1">+1,200 Reviews</div>
                          </div>
                          <div className="flex-1 space-y-1.5">
                            {[5,4,3,2,1].map((stars) => (
                              <div key={stars} className="flex items-center gap-2">
                                <span className="text-[9px] font-black text-gray-400 w-3">{stars}</span>
                                <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                                  <div className="h-full bg-primary rounded-full" style={{ width: stars === 5 ? '88%' : stars === 4 ? '9%' : '2%' }} />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {REVIEWS.map((r, i) => (
                          <div key={i} className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                            <div className="flex items-center gap-3 mb-2">
                              <div className={`w-9 h-9 rounded-xl ${r.color} flex items-center justify-center font-black text-sm text-white`}>{r.initials}</div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="text-[11px] font-black text-dark uppercase">{r.name}</span>
                                  <span className="text-[8px] font-black text-green-600 bg-green-50 px-2 py-0.5 rounded-full border border-green-200">✓ Verified</span>
                                </div>
                                <div className="flex gap-0.5 mt-0.5">
                                  {[1,2,3,4,5].map(v => <Star key={v} size={10} className="text-primary fill-primary" />)}
                                </div>
                              </div>
                              <span className="ml-auto text-[9px] font-bold text-gray-400 uppercase tracking-widest">{r.city}</span>
                            </div>
                            <p className="text-[11px] font-bold text-gray-600 leading-relaxed">{r.text}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {activeTab === 'shipping' && (
                      <div className="space-y-5">
                        <div className="p-4 bg-primary/5 rounded-2xl border border-primary/15">
                          <div className="flex items-center gap-3 mb-2">
                            <Zap size={18} className="text-primary" />
                            <h4 className="text-[11px] font-black text-dark uppercase tracking-widest">Free Express Shipping</h4>
                          </div>
                          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Nationwide delivery: 24 to 48 business hours. At no additional cost.</p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                          <div className="flex items-center gap-3 mb-2">
                            <Truck size={18} className="text-dark" />
                            <h4 className="text-[11px] font-black text-dark uppercase tracking-widest">National Shipping</h4>
                          </div>
                          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">To the whole country via leading transports. 3 to 7 business hours.</p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                          <div className="flex items-center gap-3 mb-2">
                            <RotateCcw size={18} className="text-dark" />
                            <h4 className="text-[11px] font-black text-dark uppercase tracking-widest">Returns and Exchanges</h4>
                          </div>
                          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">30 days for returns. Unopened product. We manage the collection at no cost.</p>
                        </div>
                        <div className="p-4 bg-green-50 rounded-2xl border border-green-200">
                          <div className="flex items-center gap-3 mb-2">
                            <ShieldCheck size={18} className="text-green-600" />
                            <h4 className="text-[11px] font-black text-green-700 uppercase tracking-widest">Satisfaction Guarantee</h4>
                          </div>
                          <p className="text-[10px] font-bold text-green-600/70 uppercase tracking-widest">If the product does not meet your expectations, we will refund your money without questions.</p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
           </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 bg-dark rounded-[40px] p-8 md:p-12 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-[400px] h-full bg-primary/10 rounded-full blur-[80px] pointer-events-none translate-x-1/2" />
          <div className="relative z-10 max-w-xl mx-auto">
            <div className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-4">STILL THINKING ABOUT IT?</div>
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter mb-4 leading-tight">
              More than 12,000 people <br /><span className="text-primary">have already chosen it.</span>
            </h2>
            <p className="text-white/50 text-xs font-bold uppercase tracking-widest mb-6">No risk. Guaranteed. Free nationwide shipping.</p>
            <button onClick={handleBuyNow} className="h-14 px-12 bg-primary text-white rounded-full font-black text-xs uppercase tracking-[0.2em] flex items-center gap-3 mx-auto shadow-xl shadow-primary/30 hover:shadow-primary/50 transition-all active:scale-95">
              I WANT MY OXIDUR® <ArrowRight size={18} />
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ProductPage;

