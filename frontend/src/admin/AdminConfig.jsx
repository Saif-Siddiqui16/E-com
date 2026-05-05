import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Edit2, Check, X, Tag, Maximize, Droplets, ChevronRight, Save, Loader2 } from 'lucide-react';
import API from '../utils/api';
import toast from 'react-hot-toast';
import { useLanguage } from '../context/LanguageContext';

const HEX_COLOR_REGEX = /^#([0-9A-F]{3}|[0-9A-F]{6})$/i;

const normalizeHex = (value) => {
  if (!value) return null;
  const raw = value.trim();
  const withHash = raw.startsWith('#') ? raw : `#${raw}`;
  if (!HEX_COLOR_REGEX.test(withHash)) return null;
  if (withHash.length === 4) {
    return `#${withHash[1]}${withHash[1]}${withHash[2]}${withHash[2]}${withHash[3]}${withHash[3]}`.toUpperCase();
  }
  return withHash.toUpperCase();
};

const cssColorNameToHex = (colorName) => {
  if (typeof window === 'undefined' || typeof document === 'undefined' || !colorName?.trim()) return null;
  const probe = document.createElement('span');
  probe.style.color = '';
  probe.style.color = colorName.trim();
  if (!probe.style.color) return null;
  document.body.appendChild(probe);
  const computed = window.getComputedStyle(probe).color;
  document.body.removeChild(probe);
  const match = computed.match(/\d+/g);
  if (!match || match.length < 3) return null;
  const [r, g, b] = match.slice(0, 3).map((n) => Number(n));
  if ([r, g, b].some((n) => Number.isNaN(n))) return null;
  const toHex = (n) => n.toString(16).padStart(2, '0').toUpperCase();
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
};

const resolveColorHex = (name, typedHex, fallback = '#000000') => {
  const fromHex = normalizeHex(typedHex);
  const fallbackHex = normalizeHex(fallback) || '#000000';
  const fromNameAsHex = normalizeHex(name);
  if (fromNameAsHex) return fromNameAsHex;
  const fromCssName = cssColorNameToHex(name);
  if (fromCssName && (!fromHex || fromHex === fallbackHex)) return fromCssName;
  if (fromHex) return fromHex;
  return fromCssName || fallbackHex;
};

const AdminConfig = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('categories');
  const [loading, setLoading] = useState(true);
  
  // Real State for Category, Sizes, and Colors
  const [categories, setCategories] = useState([]);
  const [sizes, setSizes] = useState([]);
  const [colors, setColors] = useState([]);
  const [configId, setConfigId] = useState(null);

  const [newItemName, setNewItemName] = useState('');
  const [newItemHex, setNewItemHex] = useState('#000000');

  const fetchConfig = async () => {
    try {
      setLoading(true);
      const res = await API.get('/config');
      if (res.data) {
        setCategories(res.data.categories || []);
        setSizes(res.data.sizes || []);
        setColors(res.data.colors || []);
        setConfigId(res.data._id);
      }
    } catch (err) {
      toast.error(t('config_load_failed') || 'Failed to load system configuration');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConfig();
  }, []);

  const handleUpdate = async (newCats, newSizes, newCols) => {
    try {
      const payload = {
        categories: newCats || categories,
        sizes: newSizes || sizes,
        colors: newCols || colors,
      };
      await API.put('/config', payload);
      toast.success(t('config_update_success') || 'Configuration updated!');
    } catch (err) {
      toast.error(t('config_save_failed') || 'Failed to save changes');
    }
  };

  const handleAdd = () => {
    if (!newItemName) return;
    let nextCats = [...categories];
    let nextSizes = [...sizes];
    let nextCols = [...colors];

    if (activeTab === 'categories') nextCats.push(newItemName);
    if (activeTab === 'sizes') nextSizes.push(newItemName);
    if (activeTab === 'colors') {
      nextCols.push({
        name: newItemName.trim(),
        hex: resolveColorHex(newItemName, newItemHex),
      });
    }

    setCategories(nextCats);
    setSizes(nextSizes);
    setColors(nextCols);
    setNewItemName('');
    setNewItemHex('#000000');
    handleUpdate(nextCats, nextSizes, nextCols);
  };

  const handleDelete = (index) => {
    let nextCats = [...categories];
    let nextSizes = [...sizes];
    let nextCols = [...colors];

    if (activeTab === 'categories') nextCats = nextCats.filter((_, i) => i !== index);
    if (activeTab === 'sizes') nextSizes = nextSizes.filter((_, i) => i !== index);
    if (activeTab === 'colors') nextCols = nextCols.filter((_, i) => i !== index);

    setCategories(nextCats);
    setSizes(nextSizes);
    setColors(nextCols);
    handleUpdate(nextCats, nextSizes, nextCols);
  };

  const tabs = [
    { id: 'categories', label: t('categories_label'), icon: Tag },
    { id: 'sizes', label: t('sizes_label'), icon: Maximize },
    { id: 'colors', label: t('colors_label'), icon: Droplets },
  ];

  if (loading) return (
    <div className="flex h-96 items-center justify-center">
      <Loader2 className="animate-spin text-primary" size={40} />
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 pb-20"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h1 className="text-2xl font-black text-dark tracking-tighter uppercase leading-none">
             {t('system_configuration')?.split(' ')[0]} <span className="text-primary">{t('system_configuration')?.split(' ')[1]}</span>
           </h1>
           <p className="text-gray-400 text-xs mt-1 font-bold">{t('manage_dynamic_options')}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-white p-1 rounded-2xl border border-gray-100 shadow-sm w-full md:w-fit overflow-x-auto scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-3 px-8 py-3 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-primary text-white shadow-lg shadow-primary/20'
                : 'text-gray-400 hover:text-dark hover:bg-gray-50'
            }`}
          >
            <tab.icon size={16} /> {tab.label}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8 items-start">
        {/* Left: Table List */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100 font-sans">
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">#</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">{t('name_value_col')}</th>
                {activeTab === 'colors' && <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">{t('preview_col')}</th>}
                <th className="px-6 py-4 text-right text-[10px] font-black uppercase tracking-widest text-gray-400">{t('actions_col')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 font-sans">
              {(activeTab === 'categories' ? categories : activeTab === 'sizes' ? sizes : colors).map((item, idx) => (
                <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 text-xs font-bold text-gray-300">{(idx + 1).toString().padStart(2, '0')}</td>
                  <td className="px-6 py-4 text-sm font-black text-dark uppercase tracking-tight">
                    {activeTab === 'colors' ? item.name : item}
                  </td>
                  {activeTab === 'colors' && (
                    <td className="px-6 py-4">
                      <div className="w-8 h-8 rounded-lg shadow-inner border border-gray-100" style={{ backgroundColor: item.hex }} />
                    </td>
                  )}
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => {
                        if (window.confirm(t('delete_confirm_msg'))) handleDelete(idx);
                      }}
                      className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
              {(activeTab === 'categories' ? categories : activeTab === 'sizes' ? sizes : colors).length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-10 text-center text-[10px] font-black uppercase text-gray-400">
                    {t('no_items_msg')}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Right: Add Form */}
        <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl">
           <h3 className="text-lg font-black text-dark uppercase tracking-tighter mb-6 flex items-center gap-2">
              <Plus size={20} className="text-primary" /> {t('add_new_label')} {tabs.find(x => x.id === activeTab).label.slice(0, -1)}
           </h3>
           
           <div className="space-y-6">
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 block">{t('name_value_col')}</label>
                <input
                  type="text"
                  placeholder={`${t('enter_name_placeholder')}`}
                  value={newItemName}
                  onChange={(e) => {
                    const nextName = e.target.value;
                    setNewItemName(nextName);
                    if (activeTab === 'colors') {
                      const autoHex = cssColorNameToHex(nextName);
                      if (autoHex) setNewItemHex(autoHex);
                    }
                  }}
                  className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 text-sm font-bold focus:outline-none focus:border-primary transition-all"
                />
              </div>

              {activeTab === 'colors' && (
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 block">{t('hex_code_label')}</label>
                  <div className="flex gap-4">
                    <input
                      type="color"
                      value={newItemHex}
                      onChange={(e) => setNewItemHex(e.target.value)}
                      className="w-16 h-14 p-1 rounded-xl bg-gray-50 border border-gray-100 cursor-pointer"
                    />
                    <input
                      type="text"
                      value={newItemHex}
                      onChange={(e) => setNewItemHex(resolveColorHex(e.target.value, e.target.value, newItemHex))}
                      className="flex-1 px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 text-sm font-mono font-bold uppercase transition-all"
                    />
                  </div>
                </div>
              )}

              <button
                onClick={handleAdd}
                className="w-full py-5 bg-dark text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] shadow-xl hover:bg-black transition-all active:scale-95 flex items-center justify-center gap-3"
              >
                <Save size={18} className="text-primary" /> {t('save_option_btn')} {tabs.find(x => x.id === activeTab).label.slice(0, -1)}
              </button>
           </div>

           <div className="mt-8 p-4 bg-primary/5 rounded-2xl border border-primary/10">
              <p className="text-[9px] font-bold text-primary uppercase tracking-[0.1em] leading-relaxed">
                 {t('config_sync_notice')}
              </p>
           </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AdminConfig;
