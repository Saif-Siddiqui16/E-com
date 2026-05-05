import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Tag, Trash2, Edit2, Package, CheckCircle2, Search, Check, ChevronDown, X, Loader2 } from 'lucide-react';
import API from '../utils/api';
import toast from 'react-hot-toast';
import { useLanguage } from '../context/LanguageContext';

const AdminOffers = () => {
  const { t } = useLanguage();
  const [offers, setOffers] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentOffer, setCurrentOffer] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [offerRes, prodRes] = await Promise.all([
        API.get('/offers'),
        API.get('/products')
      ]);
      setOffers(offerRes.data);
      setProducts(prodRes.data);
    } catch (err) {
      toast.error(t('failed_load_marketing') || 'Failed to load marketing data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenModal = (offer = null) => {
    setCurrentOffer(offer);
    setIsModalOpen(true);
  };

  const handleDeleteOffer = async (id) => {
    if (!window.confirm(t('delete_confirm_msg'))) return;
    try {
      await API.delete(`/offers/${id}`);
      setOffers(prev => prev.filter(o => (o._id || o.id) !== id));
      toast.success(t('offer_removed_msg'));
    } catch (err) {
      toast.error(t('failed_delete_offer') || 'Failed to delete offer');
    }
  };

  const handleSaveOffer = async (data) => {
    try {
      if (currentOffer) {
        const res = await API.put(`/offers/${currentOffer._id || currentOffer.id}`, data);
        setOffers(prev => prev.map(o => (o._id || o.id) === (currentOffer._id || currentOffer.id) ? res.data : o));
        toast.success(t('offer_saved_msg'));
      } else {
        const res = await API.post('/offers', data);
        setOffers(prev => [res.data, ...prev]);
        toast.success(t('offer_published_msg'));
      }
      setIsModalOpen(false);
    } catch (err) {
      toast.error(t('failed_save_offer') || 'Failed to save offer');
    }
  };

  return (
    <div className="space-y-8 pb-20 relative">
      {loading && (
        <div className="fixed inset-0 z-[150] bg-white/50 backdrop-blur-sm flex items-center justify-center">
          <Loader2 className="animate-spin text-primary" size={40} />
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Tag className="text-primary" size={18} />
            </div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('marketing_growth_label')}</span>
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight uppercase">
            {t('mega_offers_bundles')?.split(' ')[0]} <span className="text-primary">{t('mega_offers_bundles')?.split(' ')[1]}</span> {t('mega_offers_bundles')?.split(' ').slice(2).join(' ')}
          </h1>
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mt-1">{t('manage_special_packs')}</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="flex items-center justify-center gap-3 px-8 py-4 bg-primary text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:brightness-110 transition-all shadow-lg shadow-primary/25 active:scale-95 text-center"
        >
          <Plus size={18} /> {t('create_new_offer_btn')}
        </button>
      </div>

      {/* Offers Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {offers.map((offer) => (
          <motion.div
            key={offer._id || offer.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`rounded-[32px] border shadow-sm overflow-hidden flex flex-col group hover:shadow-xl transition-all duration-500 ${
              offer.darkTheme ? 'bg-[#111] border-white/5 text-white' : 'bg-white border-slate-100 text-slate-900'
            }`}
          >
            <div className={`px-8 py-6 border-b flex items-center justify-between ${
              offer.darkTheme ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'
            }`}>
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-primary text-white text-[9px] font-black uppercase tracking-widest rounded-lg">{offer.badge}</span>
                <span className={`px-3 py-1 ${offer.isActive ? 'bg-green-100 text-green-600' : 'bg-slate-200 text-slate-500'} text-[9px] font-black uppercase tracking-widest rounded-lg`}>{offer.isActive ? t('active_status') : t('inactive_status')}</span>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => handleOpenModal(offer)} className={`p-2.5 rounded-xl border transition-all ${offer.darkTheme ? 'bg-white/5 border-white/10 text-white/40 hover:text-primary hover:border-primary/40' : 'bg-white border-slate-100 text-slate-400 hover:text-primary hover:border-primary/20'}`}><Edit2 size={16} /></button>
                <button onClick={() => handleDeleteOffer(offer._id || offer.id)} className={`p-2.5 rounded-xl border transition-all ${offer.darkTheme ? 'bg-white/5 border-white/10 text-white/40 hover:text-red-500 hover:border-red-500/40' : 'bg-white border-slate-100 text-slate-400 hover:text-red-500 hover:border-red-100'}`}><Trash2 size={16} /></button>
              </div>
            </div>

            <div className="p-8 space-y-6 flex-1">
              <div className="flex gap-6">
                 <div className="flex-1">
                    <h3 className="text-xl font-black uppercase tracking-tight mb-2">{offer.title}</h3>
                    <p className={`text-[11px] font-bold uppercase leading-relaxed ${offer.darkTheme ? 'text-white/40' : 'text-slate-400'}`}>{offer.description}</p>
                 </div>
                  {offer.image && (
                    <div className="w-24 h-24 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center p-2 flex-shrink-0">
                       <img 
                          src={offer.image} 
                          alt="Pack" 
                          className="max-w-full max-h-full object-contain"
                          onError={(e) => {
                             e.target.onerror = null;
                             e.target.src = 'https://res.cloudinary.com/dzt6vj7vy/image/upload/v1712822450/paint-placeholder_o7p6vz.png'; // High-quality placeholder
                          }}
                       />
                    </div>
                  )}
              </div>

              <div className="space-y-2.5">
                <p className="text-[9px] font-black uppercase tracking-widest mb-3 flex items-center gap-2">
                  <Package size={12} className="text-primary" /> {t('included_items_label') || 'Included Items'}
                </p>
                {(offer.includedItems || []).map((item, idx) => (
                  <div key={idx} className={`flex items-center gap-3 text-[10px] font-bold uppercase tracking-wider pl-2 border-l-2 ${offer.darkTheme ? 'text-white/60 border-white/10' : 'text-slate-600 border-slate-100'}`}>
                    <CheckCircle2 size={14} className="text-green-500" /> {item}
                  </div>
                ))}
              </div>

              <div className={`pt-6 border-t flex items-end justify-between ${offer.darkTheme ? 'border-white/5' : 'border-slate-50'}`}>
                <div>
                   {offer.oldPrice && <p className={`text-[9px] font-black line-through uppercase tracking-widest mb-1 ${offer.darkTheme ? 'text-white/20' : 'text-slate-300'}`}>${offer.oldPrice.toLocaleString()}</p>}
                  <p className="text-3xl font-black tracking-tighter">${offer.price.toLocaleString()}</p>
                </div>
                <div className="text-right">
                  {offer.oldPrice && <p className="text-[9px] font-black text-red-500 uppercase tracking-widest bg-red-50 px-3 py-1 rounded-full mb-1 inline-block">SAVE {Math.round((1 - offer.price / offer.oldPrice) * 100)}%</p>}
                  <p className={`text-[9px] font-black uppercase tracking-widest ${offer.darkTheme ? 'text-white/20' : 'text-slate-300'}`}>Fixed Pack Price</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}

        <button onClick={() => handleOpenModal()} className="border-2 border-dashed border-slate-200 rounded-[32px] p-12 flex flex-col items-center justify-center gap-4 text-slate-400 hover:border-primary/40 hover:bg-slate-50 transition-all duration-300 group min-h-[400px]">
          <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center group-hover:bg-primary/10 group-hover:scale-110 transition-all duration-500"><Plus size={32} className="group-hover:text-primary" /></div>
          <p className="text-[11px] font-black uppercase tracking-[0.2em]">{t('add_new_bundle_btn') || 'Add New Bundle Pack'}</p>
        </button>
      </div>

      <OfferModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        offer={currentOffer} 
        products={products}
        onSave={handleSaveOffer}
      />
    </div>
  );
};

const OfferModal = ({ isOpen, onClose, offer, products, onSave }) => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    title: '', badge: '', description: '', price: '', oldPrice: '', includedItems: [''], darkTheme: false, isActive: true, image: ''
  });
  const [showProductSearch, setShowProductSearch] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (offer) {
      setFormData({ 
        ...offer, 
        includedItems: (offer.includedItems && offer.includedItems.length > 0) ? [...offer.includedItems] : [''] 
      });
    } else {
      setFormData({ title: '', badge: '', description: '', price: '', oldPrice: '', includedItems: [''], darkTheme: false, isActive: true, image: '' });
    }
  }, [offer, isOpen]);

  if (!isOpen) return null;

  const handleAddItem = () => setFormData(prev => ({ ...prev, includedItems: [...prev.includedItems, ''] }));
  const handleRemoveItem = (index) => setFormData(prev => ({ ...prev, includedItems: prev.includedItems.filter((_, i) => i !== index) }));
  const handleItemChange = (index, value) => {
    const newItems = [...formData.includedItems];
    newItems[index] = value;
    setFormData(prev => ({ ...prev, includedItems: newItems }));
  };

  const selectProductForItem = (index, product) => {
    handleItemChange(index, product.name);
    setShowProductSearch(null);
    setSearchTerm('');
    
    // Auto-set bundle image if it's the first product
    if (index === 0 && !formData.image) {
      setFormData(prev => ({ ...prev, image: product.img }));
    }

    // Auto-calculate Original Price
    setFormData(prev => {
      const currentOldPrice = Number(prev.oldPrice) || 0;
      return {
        ...prev,
        oldPrice: currentOldPrice + product.price
      };
    });
  };

  const uploadImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formDataUpload = new FormData();
    formDataUpload.append('image', file);

    const loadId = toast.loading(t('uploading_msg') || 'Uploading image...');
    try {
      const { data } = await API.post('/upload', formDataUpload, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setFormData(prev => ({ ...prev, image: data.imageUrl }));
      toast.success(t('upload_success') || 'Image uploaded', { id: loadId });
    } catch (err) {
      toast.error(t('upload_failed') || 'Upload failed', { id: loadId });
    }
  };

  const filteredProducts = products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.price) {
      toast.error(t('required_fields_msg') || 'Title and Price are required');
      return;
    }
    onSave({
      ...formData,
      price: Number(formData.price),
      oldPrice: Number(formData.oldPrice),
      includedItems: formData.includedItems.filter(i => i.trim() !== '')
    });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />
        
        <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="relative bg-white w-full max-w-2xl rounded-[40px] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
          {/* Modal Header */}
          <div className="px-10 py-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 flex-shrink-0">
            <div>
              <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">{offer ? t('edit_offer_title') : t('create_new_offer_btn')}</h2>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{t('configure_bundle_subtitle') || 'Configure your promotional bundle'}</p>
            </div>
            <button onClick={onClose} className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-slate-400 hover:text-red-500 transition-all"><X size={20} /></button>
          </div>

          <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto">
            <div className="p-10 space-y-8">
              {/* Theme & Status */}
              <div className="flex items-center gap-8 p-6 bg-slate-50 rounded-3xl border border-slate-100">
                 <div className="flex items-center gap-3">
                    <input type="checkbox" id="darkTheme" checked={formData.darkTheme} onChange={(e) => setFormData({...formData, darkTheme: e.target.checked})} className="w-5 h-5 rounded accent-primary cursor-pointer" />
                    <label htmlFor="darkTheme" className="text-[11px] font-black uppercase tracking-widest text-slate-900 cursor-pointer">{t('dark_theme_card')}</label>
                 </div>
                 <div className="flex items-center gap-3 border-l pl-8 border-slate-200">
                    <input type="checkbox" id="isActive" checked={formData.isActive} onChange={(e) => setFormData({...formData, isActive: e.target.checked})} className="w-5 h-5 rounded accent-green-500 cursor-pointer" />
                    <label htmlFor="isActive" className="text-[11px] font-black uppercase tracking-widest text-slate-900 cursor-pointer">{t('live_on_website')}</label>
                 </div>
              </div>

              {/* Basic Info */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('bundle_title_label')}</label>
                  <input type="text" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} placeholder="e.g. MEGA DUO PACK" className="w-full h-14 px-6 rounded-2xl bg-slate-50 border border-slate-100 text-[11px] font-bold uppercase tracking-widest text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('offer_badge_label') || 'Offer Badge'}</label>
                  <input type="text" value={formData.badge} onChange={(e) => setFormData({...formData, badge: e.target.value})} placeholder={t('offer_badge_placeholder')} className="w-full h-14 px-6 rounded-2xl bg-slate-50 border border-slate-100 text-[11px] font-bold uppercase tracking-widest text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('bundle_desc_label') || 'Bundle Description'}</label>
                <textarea value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} rows="2" className="w-full p-6 rounded-3xl bg-slate-50 border border-slate-100 text-[11px] font-bold uppercase tracking-widest text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" placeholder={t('bundle_desc_placeholder')}></textarea>
              </div>

              {/* Pricing */}
              <div className="grid md:grid-cols-2 gap-6 p-6 bg-slate-100/50 rounded-[32px] border border-slate-100">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('bundle_price_label')}</label>
                  <input type="number" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} className="w-full h-14 px-6 rounded-2xl bg-white border border-slate-200 text-sm font-black text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('original_price_label')}</label>
                  <input type="number" value={formData.oldPrice} onChange={(e) => setFormData({...formData, oldPrice: e.target.value})} className="w-full h-14 px-6 rounded-2xl bg-white border border-slate-200 text-sm font-black text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
                </div>
              </div>

              {/* Selection/Linked Items List */}
              <div className="space-y-4">
                 <div className="flex items-center justify-between">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                      <Package size={14} className="text-primary" /> {t('select_products_bundle')}
                    </label>
                    <button type="button" onClick={handleAddItem} className="text-[9px] font-black text-primary uppercase tracking-widest hover:underline cursor-pointer">{t('add_row_btn')}</button>
                 </div>
                 
                 <div className="space-y-3">
                    {formData.includedItems.map((item, i) => (
                      <div key={i} className="relative group/row">
                        <div className="flex gap-3">
                          <div className="flex-1 relative">
                            <input 
                              type="text" 
                              value={item} 
                              onChange={(e) => handleItemChange(i, e.target.value)} 
                              onFocus={() => setShowProductSearch(i)}
                              className="w-full h-12 px-6 pr-12 rounded-xl bg-slate-50 border border-slate-100 text-[10px] font-bold uppercase tracking-widest text-slate-900 transition-all focus:bg-white focus:ring-2 focus:ring-primary/10" 
                              placeholder={t('select_product_placeholder') || 'Type or click to select product...'} 
                            />
                            <button 
                              type="button"
                              onClick={() => setShowProductSearch(showProductSearch === i ? null : i)}
                              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-primary transition-all"
                            >
                              <ChevronDown size={16} />
                            </button>
                          </div>
                          <button type="button" onClick={() => handleRemoveItem(i)} className="p-3 bg-white border border-slate-100 rounded-xl text-slate-300 hover:text-red-500 transition-all hover:bg-red-50"><Trash2 size={14} /></button>
                        </div>

                        {/* Dropdown Search */}
                        <AnimatePresence>
                          {showProductSearch === i && (
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="absolute left-0 right-14 top-14 bg-white border border-slate-100 rounded-2xl shadow-2xl z-[110] p-4 space-y-3 overflow-hidden">
                              <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={14} />
                                <input 
                                  autoFocus
                                  type="text" 
                                  placeholder={t('search_inventory_placeholder')} 
                                  value={searchTerm}
                                  onChange={(e) => setSearchTerm(e.target.value)}
                                  className="w-full pl-9 pr-4 py-2 bg-slate-50 border-none rounded-lg text-[10px] font-black uppercase outline-none focus:ring-2 focus:ring-primary/10"
                                />
                              </div>
                              <div className="max-h-48 overflow-y-auto space-y-1 pr-2 custom-scrollbar">
                                {filteredProducts.map(prod => (
                                  <button 
                                    type="button"
                                    key={prod._id || prod.id} 
                                    onClick={() => selectProductForItem(i, prod)}
                                    className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-all text-left"
                                  >
                                    <div className="flex items-center gap-3">
                                      <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center overflow-hidden"><img src={prod.img} className="max-w-full" alt="" /></div>
                                      <span className="text-[9px] font-black uppercase text-slate-600">{prod.name}</span>
                                    </div>
                                    <span className="text-[9px] font-black text-primary">${prod.price}</span>
                                  </button>
                                ))}
                                {filteredProducts.length === 0 && <p className="text-center py-4 text-[9px] font-black text-slate-300 uppercase italic">{t('no_products_matched') || 'No products matched'}</p>}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                 </div>
              </div>

              {/* Bundle Visual */}
              <div className="space-y-4 pt-4 border-t border-slate-50">
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                    <Check size={14} className="text-green-500" /> {t('bundle_thumb_label')}
                 </label>
                 <div className="flex items-center gap-6">
                    <div className="w-32 h-32 rounded-3xl bg-slate-50 border-2 border-dashed border-slate-200 flex items-center justify-center p-2 group relative overflow-hidden transition-all">
                       {formData.image ? (
                          <>
                            <img 
                              src={formData.image} 
                              alt="Bundle" 
                              className="max-w-full max-h-full object-contain"
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.style.opacity = '0.3';
                              }}
                            />
                            <button type="button" onClick={() => setFormData({...formData, image: ''})} className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-all"><X size={12} /></button>
                          </>
                       ) : (
                          <div className="text-center">
                            <Plus size={20} className="mx-auto text-slate-300 mb-1" />
                            <p className="text-[8px] font-black text-slate-300 uppercase leading-tight">{t('no_image_selected')}</p>
                          </div>
                       )}
                    </div>
                    <div className="flex-1 space-y-3">
                        <p className="text-[10px] font-bold text-slate-400 leading-relaxed uppercase">{t('select_image_instruction') || 'Select an image from your device to represent this bundle pack.'}</p>
                        <input 
                           type="file" 
                           id="offer-upload" 
                           className="hidden" 
                           accept="image/*"
                           onChange={uploadImage}
                        />
                        <label 
                           htmlFor="offer-upload"
                           className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-600 hover:border-primary hover:text-primary transition-all cursor-pointer"
                        >
                           <Plus size={14} /> {t('choose_file_btn')}
                        </label>
                        {formData.image && <p className="text-[8px] font-medium text-slate-300 truncate max-w-[200px]">{formData.image}</p>}
                     </div>
                  </div>
               </div>
            </div>

            {/* Modal Footer */}
            <div className="p-8 border-t border-slate-100 flex items-center gap-4 bg-slate-50/50">
              <button type="button" onClick={onClose} className="flex-1 h-14 rounded-2xl border border-slate-100 text-[11px] font-black uppercase tracking-widest text-slate-400 hover:bg-white transition-all">{t('cancel_btn')}</button>
              <button type="submit" className="flex-[2] h-14 rounded-2xl bg-[#111] text-white text-[11px] font-black uppercase tracking-widest hover:brightness-125 transition-all shadow-xl shadow-black/10 active:scale-95">
                {offer ? t('apply_changes_btn') : t('publish_to_store_btn')}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default AdminOffers;
