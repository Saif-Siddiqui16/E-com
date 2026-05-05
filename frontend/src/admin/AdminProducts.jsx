import React, { useState, useEffect } from 'react';
import { Search, Plus, Filter, Edit2, Trash2, Package, Download, Eye, ExternalLink, X, Check, Loader2, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import API from '../utils/api';
import toast from 'react-hot-toast';
import { useLanguage } from '../context/LanguageContext';

const GET_STATUS_CFG = (t) => ({
  [t('status_active')]:       { color: 'bg-green-100 text-green-700 border-green-200' },
  [t('status_low_stock')]:    { color: 'bg-amber-100 text-amber-700 border-amber-200' },
  [t('status_out_of_stock')]: { color: 'bg-red-100 text-red-700 border-red-200' },
});

/* ─── Product Detail / Edit Modal ─── */
const ProductModal = ({ onClose, onSave, product, mode = 'create', config }) => {
  const { t } = useLanguage();
  const isView = mode === 'view';
  
  const availableCategories = config?.categories || ['Enamels', 'Industrial', 'Wood', 'Promotions'];
  const availableSizes = config?.sizes || ['1 Liter', '4 Liters', '10 Liters', '20 Liters'];
  const availableColors = config?.colors || [];

  const initialForm = product ? {
    ...product,
    img: product.img || product.images?.[0] || '',
    sizes: product.sizes || [],
    colors: product.colors || []
  } : { 
    name: '', 
    sku: '', 
    price: '', 
    stock: '', 
    category: availableCategories[0],
    sizes: [availableSizes[0]],
    colors: availableColors[0] ? [availableColors[0].hex] : [],
    img: ''
  };

  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  
  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  
  const toggleSize = (size) => {
    if (isView) return;
    const newSizes = (form.sizes || []).includes(size) 
      ? form.sizes.filter(s => s !== size) 
      : [...(form.sizes || []), size];
    setForm({ ...form, sizes: newSizes });
  };

  const toggleColor = (colorHex) => {
    if (isView) return;
    const newColors = (form.colors || []).includes(colorHex) 
      ? form.colors.filter(c => c !== colorHex) 
      : [...(form.colors || []), colorHex];
    setForm({ ...form, colors: newColors });
  };
  
  const uploadImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formDataUpload = new FormData();
    formDataUpload.append('image', file);

    const loadId = toast.loading(t('uploading_msg') || 'Uploading product image...');
    try {
      const { data } = await API.post('/upload', formDataUpload, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setForm(prev => ({ ...prev, img: data.imageUrl }));
      toast.success(t('upload_success') || 'Image uploaded', { id: loadId });
    } catch (err) {
      toast.error(t('upload_failed') || 'Upload failed', { id: loadId });
    }
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isView) return;
    if (!form.name || !form.sku || !form.price) return toast.error(t('required_fields_error'));
    
    setSubmitting(true);
    try {
      await onSave({ 
        ...form, 
        price: Number(form.price), 
        stock: Number(form.stock), 
        status: Number(form.stock) === 0 ? t('status_out_of_stock') : Number(form.stock) < 10 ? t('status_low_stock') : t('status_active'),
      });
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[200] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
        className="bg-white rounded-[32px] shadow-2xl w-full max-w-lg p-8 max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-black text-dark uppercase tracking-tight">
            <span className="text-primary">{mode === 'view' ? t('view_product_label') : mode === 'edit' ? t('edit_product_label') : t('new_product_label')}</span> {t('product_label') || 'PRODUCT'}
          </h2>
          <button onClick={onClose} className="p-2 bg-gray-50 rounded-xl hover:bg-gray-100 text-gray-400"><X size={20} /></button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">{t('product_name_label')}</label>
              <input
                readOnly={isView}
                type="text" name="name" value={form.name} onChange={handle}
                placeholder="e.g. OXIDUR® Anti-Rust Enamel"
                className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 text-sm font-bold text-dark focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">{t('sku_core_label')}</label>
                {!isView && (
                  <button 
                    type="button" 
                    onClick={() => {
                      const prefix = form.name ? form.name.substring(0, 3).toUpperCase() : 'PROD';
                      const random = Math.floor(Math.random() * 1000);
                      const generated = `${prefix}-${Date.now().toString().slice(-4)}-${random}`;
                      setForm(prev => ({ ...prev, sku: generated }));
                    }}
                    className="text-[9px] font-black text-primary hover:underline uppercase"
                  >
                    {t('generate_unique_btn')}
                  </button>
                )}
              </div>
              <input
                readOnly={isView}
                type="text" name="sku" value={form.sku} onChange={handle}
                placeholder="OXD-BASE"
                className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 text-sm font-bold text-dark focus:ring-2 focus:ring-primary/20 outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">{t('base_price_label')}</label>
              <input
                readOnly={isView}
                type="number" name="price" value={form.price} onChange={handle}
                className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 text-sm font-bold text-dark focus:ring-2 focus:ring-primary/20 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">{t('inventory_units_label')}</label>
              <input
                readOnly={isView}
                type="number" name="stock" value={form.stock} onChange={handle}
                className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 text-sm font-bold text-dark focus:ring-2 focus:ring-primary/20 outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">{t('category_label')}</label>
                <select disabled={isView} name="category" value={form.category} onChange={handle}
                className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 text-sm font-bold text-dark focus:ring-2 focus:ring-primary/20 outline-none appearance-none">
                {availableCategories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-gray-100">
             <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">{t('product_thumb_label')}</label>
             <div className="flex items-center gap-6">
                <div className="w-24 h-24 rounded-2xl bg-gray-50 border-2 border-dashed border-gray-100 flex items-center justify-center p-2 group relative overflow-hidden transition-all">
                   {form.img ? (
                      <>
                        <img src={form.img} alt="Product" className="max-w-full max-h-full object-contain" />
                        {!isView && <button type="button" onClick={() => setForm({...form, img: ''})} className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-all"><X size={12} /></button>}
                      </>
                   ) : (
                      <div className="text-center">
                        <Plus size={16} className="mx-auto text-gray-300 mb-1" />
                        <p className="text-[8px] font-black text-gray-300 uppercase leading-tight">{t('no_photo_label')}</p>
                      </div>
                   )}
                </div>
                {!isView && (
                  <div className="flex-1 space-y-2">
                    <input type="file" id="prod-upload" className="hidden" accept="image/*" onChange={uploadImage} />
                    <label htmlFor="prod-upload" className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-[9px] font-black uppercase tracking-widest text-gray-600 hover:border-primary hover:text-primary transition-all cursor-pointer">
                       {t('choose_file_btn')}
                    </label>
                    <p className="text-[9px] font-bold text-gray-400 leading-tight uppercase">{t('upload_photo_instr')}</p>
                  </div>
                )}
             </div>
          </div>

          <div className="pt-4 border-t border-gray-100">
             <h3 className="text-[11px] font-black text-dark uppercase tracking-widest mb-4 flex items-center gap-2">
                <Filter size={14} className="text-primary" /> {t('product_variants_label')}
             </h3>
             
             <div className="space-y-6">
                <div>
                  <label className="block text-[9px] font-black uppercase tracking-widest text-gray-400 mb-3">{t('selected_sizes_label')}</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {availableSizes.map(size => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => toggleSize(size)}
                        className={`px-3 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all border-2 text-center ${
                          (form.sizes || []).includes(size) ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20' : 'bg-white border-gray-100 text-gray-400'
                        } ${isView ? 'cursor-default' : 'hover:border-primary/50 active:scale-95'}`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] font-black uppercase tracking-widest text-gray-400 mb-3">{t('selected_colors_label')}</label>
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
                    {availableColors.map(color => (
                      <button
                        key={color.hex}
                        type="button"
                        title={color.name}
                        onClick={() => toggleColor(color.hex)}
                        className={`aspect-square w-full rounded-xl border-2 transition-all flex items-center justify-center ${
                          (form.colors || []).includes(color.hex) ? 'border-primary ring-2 ring-primary/20 scale-110 shadow-lg' : 'border-gray-100 text-gray-300'
                        } ${isView ? 'cursor-default' : 'hover:border-gray-300 active:scale-95'}`}
                        style={{ backgroundColor: color.hex }}
                      >
                        {(form.colors || []).includes(color.hex) && <Check size={16} className={(color.hex === '#FFFFFF' || color.name?.toLowerCase().includes('white')) ? 'text-dark' : 'text-white'} />}
                      </button>
                    ))}
                  </div>
                </div>
             </div>
          </div>
          
          <div className="flex gap-4 pt-6">
            <button type="button" onClick={onClose} className="flex-1 py-4 rounded-2xl border border-gray-200 text-[10px] font-black uppercase tracking-widest text-gray-500 hover:bg-gray-50 transition-all active:scale-95">
              {isView ? (t('back_inventory_btn') || 'BACK TO INVENTORY') : t('cancel_btn')}
            </button>
            {!isView && (
              <button disabled={submitting} type="submit" className="flex-1 py-4 rounded-2xl bg-primary text-white text-[10px] font-black uppercase tracking-widest hover:bg-primary-dark transition-all flex items-center justify-center gap-2 shadow-xl shadow-primary/20 active:scale-95 disabled:opacity-50">
                {submitting ? <Loader2 className="animate-spin" size={16} /> : <Check size={16} />} 
                {mode === 'edit' ? t('update_product_btn') : t('save_product_btn')}
              </button>
            )}
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

/* ─── AdminProducts Component ─── */
const AdminProducts = () => {
  const { t } = useLanguage();
  const STATUS_CFG = GET_STATUS_CFG(t);
  const [products, setProducts] = useState([]);
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [modalCtx, setModalCtx] = useState({ show: false, mode: 'create', product: null });
  const [page, setPage] = useState(1);
  const PER_PAGE = 8;
  const ALL_CAT_LABEL = t('all_label') || 'All';

  const normalizeProductForUI = (p) => ({
    ...p,
    img: p.img || p.images?.[0] || '',
  });

  const fetchAllData = async () => {
    try {
      setLoading(true);
      const [prodRes, configRes] = await Promise.all([
        API.get('/products'),
        API.get('/config')
      ]);
      setProducts((prodRes.data || []).map(normalizeProductForUI));
      setConfig(configRes.data);
    } catch (err) {
      toast.error(t('failed_load_products') || 'Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  const deleteProduct = async (id) => {
    if (!window.confirm(t('delete_confirm_msg'))) return;
    try {
      await API.delete(`/products/${id}`);
      setProducts(prev => prev.filter(p => p._id !== id));
      toast.success(t('product_deleted_msg'));
    } catch (err) {
      toast.error(t('delete_failed_msg'));
    }
  };

  const saveProduct = async (p) => {
    try {
      const payload = {
        ...p,
        images: p.img ? [p.img] : [],
      };

      if (modalCtx.mode === 'edit') {
        const res = await API.put(`/products/${p._id}`, payload);
        setProducts(prev => prev.map(o => o._id === p._id ? normalizeProductForUI(res.data) : o));
        toast.success(t('product_updated_msg'));
      } else {
        const res = await API.post('/products', payload);
        setProducts(prev => [normalizeProductForUI(res.data), ...prev]);
        toast.success(t('new_product_added_msg'));
      }
    } catch (err) {
      const msg = err.response?.data?.message || '';
      if (msg.includes('duplicate key error') && msg.includes('sku')) {
        toast.error(t('sku_in_use_msg'));
      } else {
        toast.error(t('config_save_failed'));
      }
      throw err; // Re-throw to keep modal open if necessary
    }
  };

  const exportCSV = () => {
    const headers = ['Name', 'SKU', 'Price', 'Stock', 'Category'];
    const rows = products.map(p => [p.name, p.sku, p.price, p.stock, p.category]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'oxidur_inventory.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  const filtered = products.filter(p => {
    const matchCat = selectedCategory === ALL_CAT_LABEL || p.category === selectedCategory;
    const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.sku.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCat && matchSearch;
  });

  const inventoryValue = products.reduce((acc, p) => acc + (p.price * p.stock), 0);
  const totalPages = Math.ceil(filtered.length / PER_PAGE) || 1;
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 font-sans pb-6">
      <AnimatePresence>
        {modalCtx.show && (
          <ProductModal 
            mode={modalCtx.mode} product={modalCtx.product} config={config}
            onClose={() => setModalCtx({ show: false, mode: 'create', product: null })} 
            onSave={saveProduct} 
          />
        )}
      </AnimatePresence>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-black text-dark tracking-tighter uppercase leading-none">
            {t('product_label') || 'Product'} <span className="text-primary">{t('inventory_label') || 'Inventory'}</span>
          </h1>
          <p className="text-gray-400 text-xs mt-1 font-bold">{t('manage_oxidur_items') || 'Manage OXIDUR® items and live stock'}</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={exportCSV} className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-xl text-[10px] font-black uppercase tracking-widest hover:border-primary transition-all">
            <Download size={14} /> {t('export_csv_btn') || 'Export CSV'}
          </button>
          <button onClick={() => setModalCtx({ show: true, mode: 'create', product: null })} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/20 active:scale-95">
            <Plus size={15} /> {t('add_item_btn') || 'Add Item'}
          </button>
        </div>
      </div>

      <div className="bg-white px-4 py-3 rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-3 items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
            <input 
              type="text" placeholder={t('search_by_name_sku') || "Search by name or sku..."} 
              className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-transparent rounded-xl text-xs font-bold outline-none focus:border-primary"
              value={searchTerm} onChange={e => { setSearchTerm(e.target.value); setPage(1); }}
            />
          </div>
          <div className="bg-gray-100 p-1 rounded-xl flex items-center gap-0.5 overflow-x-auto no-scrollbar">
            {[ALL_CAT_LABEL, ...(config?.categories || [])].map(cat => (
              <button 
                key={cat} onClick={() => { setSelectedCategory(cat); setPage(1); }}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${selectedCategory === cat ? 'bg-white text-primary shadow-sm' : 'text-gray-400 hover:text-dark'}`}
              >{cat}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden relative min-h-[400px]">
        {loading && (
          <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] z-50 flex items-center justify-center">
            <Loader2 className="animate-spin text-primary" size={40} />
          </div>
        )}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px]">
            <thead>
              <tr className="border-b border-gray-50 bg-gray-50/80">
                {[t('visual_product_col') || 'Visual / Product', 'Base SKU', t('category_label'), t('details_label'), t('price_label'), t('inventory_label'), t('status_label'), t('actions_col')].map((h, i) => (
                  <th key={h} className={`px-4 py-3 text-[9px] font-black text-gray-400 uppercase tracking-widest ${i === 7 ? 'text-right' : 'text-left'}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {paginated.length === 0 ? (
                <tr><td colSpan={8} className="px-4 py-20 text-center text-[10px] font-black uppercase text-gray-300">{t('no_items_matched') || 'No items matched your search'}</td></tr>
              ) : paginated.map(p => (
                <tr key={p._id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-50 border border-slate-100 rounded-lg overflow-hidden flex items-center justify-center">
                        <img 
                          src={p.img || p.images?.[0] || '/assets/official-bucket.png'} 
                          alt="" 
                          className="w-full h-full object-cover" 
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://res.cloudinary.com/dzt6vj7vy/image/upload/v1712822450/paint-placeholder_o7p6vz.png';
                          }}
                        />
                      </div>
                      <span className="font-black text-dark text-xs uppercase truncate max-w-[200px]">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 font-mono text-[10px] text-gray-400">{p.sku}</td>
                  <td className="px-4 py-4">
                     <span className="px-2 py-0.5 bg-primary/5 text-primary rounded text-[9px] font-black uppercase border border-primary/10">{p.category}</span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-[8px] font-bold text-gray-400 uppercase">{t('sizes_label')}: {p.sizes?.length}</span>
                      <span className="text-[8px] font-bold text-gray-400 uppercase">{t('colors_label')}: {p.colors?.length}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 font-black text-dark text-sm">${p.price.toLocaleString()}</td>
                  <td className="px-4 py-4">
                    <div className="flex flex-col gap-1">
                       <span className="text-xs font-black text-dark">{p.stock} <span className="text-[9px] text-gray-300">{t('units_label')}</span></span>
                       <div className="w-16 h-1 bg-gray-100 rounded-full overflow-hidden">
                          <div className={`h-full ${p.status === t('status_low_stock') ? 'bg-amber-400' : p.status === t('status_out_of_stock') ? 'bg-red-400' : 'bg-primary'}`} style={{ width: `${Math.min(100, (p.stock / 20) * 100)}%` }} />
                       </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 rounded-full text-[9px] font-black uppercase border ${STATUS_CFG[p.status]?.color || 'bg-gray-100'}`}>{p.status}</span>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                       <button onClick={() => setModalCtx({ show: true, mode: 'view', product: p })} className="p-2 bg-slate-100 text-slate-400 hover:bg-primary hover:text-white rounded-lg transition-all"><Eye size={14}/></button>
                       <button onClick={() => setModalCtx({ show: true, mode: 'edit', product: p })} className="p-2 bg-slate-100 text-slate-400 hover:bg-primary hover:text-white rounded-lg transition-all"><Edit2 size={14}/></button>
                       <button onClick={() => deleteProduct(p._id)} className="p-2 bg-slate-100 text-slate-400 hover:bg-red-500 hover:text-white rounded-lg transition-all"><Trash2 size={14}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-5 py-3 border-t border-gray-50 bg-gray-50/30 flex flex-col sm:flex-row items-center justify-between gap-3 font-sans">
           <div className="flex items-center gap-8">
              <div className="flex flex-col"><span className="text-[9px] font-black text-gray-400 uppercase">{t('items_in_stack_label')}</span><span className="font-black text-dark text-sm">{filtered.length}</span></div>
              <div className="flex flex-col"><span className="text-[9px] font-black text-gray-400 uppercase">{t('stock_valuation_label')}</span><span className="font-black text-primary text-sm">${inventoryValue.toLocaleString()}</span></div>
           </div>
           <div className="flex items-center gap-1.5">
             <button disabled={page === 1} onClick={() => setPage(page - 1)} className="w-8 h-8 rounded-lg bg-white border border-gray-200 text-dark flex items-center justify-center disabled:opacity-30 hover:border-primary transition-all">
                <ChevronRight size={14} className="rotate-180" />
             </button>
             {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button key={p} onClick={() => setPage(p)} className={`w-8 h-8 rounded-lg text-xs font-black transition-all ${p === page ? 'bg-primary text-white shadow-md' : 'text-slate-400 hover:bg-white hover:text-dark'}`}>{p}</button>
             ))}
             <button disabled={page === totalPages} onClick={() => setPage(page + 1)} className="w-8 h-8 rounded-lg bg-white border border-gray-200 text-dark flex items-center justify-center disabled:opacity-30 hover:border-primary transition-all">
                <ChevronRight size={14} />
             </button>
           </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AdminProducts;
