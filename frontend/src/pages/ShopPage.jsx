import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Star, Filter, Search, ChevronRight, Grid, List, Loader2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import API from '../utils/api';
import toast from 'react-hot-toast';

const ShopPage = () => {
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewType, setViewType] = useState('grid');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [prodRes, configRes] = await Promise.all([
          API.get('/products'),
          API.get('/config')
        ]);
        const normalizedProducts = (prodRes.data || []).map((p) => ({
          ...p,
          img: p.img || p.images?.[0] || '/assets/official-bucket.png',
          price: Number(p.price) || 0,
        }));

        // Show only items that are available for sale.
        const sellableProducts = normalizedProducts.filter((p) => p.status !== 'Out of Stock');
        setProducts(sellableProducts);

        const categoriesFromProducts = Array.from(new Set(sellableProducts.map((p) => p.category).filter(Boolean)));
        if (categoriesFromProducts.length > 0) {
          setCategories(['All', ...categoriesFromProducts]);
        } else if (configRes.data && configRes.data.categories) {
          setCategories(['All', ...configRes.data.categories]);
        }
      } catch (err) {
        toast.error('Failed to load products');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-[#FAFAFA] min-h-screen pt-24 sm:pt-28 md:pt-36 pb-24">
      <div className="container-custom">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4 text-[10px] font-black uppercase tracking-widest text-gray-400">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight size={12} className="opacity-30" />
            <span className="text-dark">Official Shop</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-dark tracking-tighter uppercase mb-4">
                Explore The <span className="text-primary">OXIDUR®</span> Line
              </h1>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">
                Professional protection for all surfaces. Industrial performance at home.
              </p>
            </div>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="bg-white rounded-[32px] p-4 md:p-6 mb-12 border border-gray-100 shadow-xl flex flex-col lg:flex-row gap-6 items-center justify-between">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 w-full lg:w-auto scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap border-2 ${
                  selectedCategory === cat
                    ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20'
                    : 'bg-white border-gray-50 text-gray-400 hover:border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 w-full lg:w-auto">
            <div className="relative flex-grow lg:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-12 pl-12 pr-6 rounded-2xl bg-gray-50 border border-gray-100 text-[11px] font-bold uppercase tracking-widest text-dark placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
            <div className="flex items-center bg-gray-100 p-1 rounded-xl">
              <button
                onClick={() => setViewType('grid')}
                className={`p-2 rounded-lg transition-all ${viewType === 'grid' ? 'bg-white text-primary shadow-sm' : 'text-gray-400'}`}
              >
                <Grid size={18} />
              </button>
              <button
                onClick={() => setViewType('list')}
                className={`p-2 rounded-lg transition-all ${viewType === 'list' ? 'bg-white text-primary shadow-sm' : 'text-gray-400'}`}
              >
                <List size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Results Info */}
        <div className="mb-8 flex justify-between items-center">
          <span className="text-[10px] font-black text-dark uppercase tracking-widest">
            Showing <span className="text-primary">{filteredProducts.length}</span> Products
          </span>
          <div className="flex items-center gap-2">
             <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Sort By:</span>
             <select className="bg-transparent text-[10px] font-black uppercase tracking-widest text-dark cursor-pointer focus:outline-none">
                <option>Newest</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
             </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className="relative min-h-[400px]">
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/50 backdrop-blur-[2px] z-10">
              <Loader2 className="animate-spin text-primary" size={40} />
            </div>
          )}
          <div className={`grid ${viewType === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'} gap-6 sm:gap-8 items-stretch`}>
            <AnimatePresence>
              {filteredProducts.map((p, i) => (
                <motion.div
                  key={p._id || p.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className={`group bg-white rounded-[32px] overflow-hidden border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-500 h-full flex ${viewType === 'list' ? 'flex-row items-center p-6 gap-8' : 'flex-col'}`}
                >
                  {/* Image Container */}
                  <div className={`relative ${viewType === 'list' ? 'w-48 h-48' : 'aspect-square'} bg-gray-50 flex items-center justify-center p-8 transition-colors group-hover:bg-white`}>
                    <img
                      src={p.img || '/assets/official-bucket.png'}
                      alt={p.name}
                      className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-700"
                    />
                    
                    {/* Badges */}
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                       <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-lg text-[8px] font-black text-dark uppercase tracking-widest shadow-sm">
                         {p.category}
                       </span>
                    </div>

                    {/* Quick View Button */}
                    <div className="absolute inset-0 bg-dark/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                       <Link
                         to={`/product/${p._id || p.id}`}
                         className="px-6 py-3 bg-white text-dark rounded-xl text-[9px] font-black uppercase tracking-widest transform translate-y-4 group-hover:translate-y-0 transition-all hover:bg-primary hover:text-white"
                       >
                         View Details
                       </Link>
                    </div>
                  </div>

                  {/* Content Container */}
                  <div className={`p-6 flex flex-col ${viewType === 'list' ? 'flex-1' : ''}`}>
                    <div className="flex items-center gap-1 mb-2 text-primary">
                       {[1,2,3,4,5].map(v => <Star key={v} size={10} fill="currentColor" />)}
                       <span className="text-[8px] font-black text-gray-300 uppercase tracking-widest ml-1">4.9</span>
                    </div>
                    
                    <h3 className="text-sm font-black text-dark uppercase tracking-tight mb-2 leading-tight min-h-[48px] line-clamp-2">
                       {p.name}
                    </h3>

                    <div className="flex items-baseline gap-2 mb-6">
                       <span className="text-xl font-black text-dark">${p.price.toLocaleString()}</span>
                    </div>

                    <div className="mt-auto">
                      <button
                        onClick={() => addToCart({ ...p, id: p._id || p.id, productId: p._id || p.id, quantity: 1, title: p.name, image: p.img || '/assets/official-bucket.png' })}
                        disabled={p.stock === 0}
                        className={`w-full py-4 rounded-2xl flex items-center justify-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] transition-all active:scale-95 ${
                           p.stock === 0
                             ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                             : 'bg-dark text-white hover:bg-black shadow-xl shadow-black/10 hover:shadow-black/20'
                        }`}
                      >
                        <ShoppingCart size={14} /> {p.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                      </button>
                    </div>
                    
                    <div className="mt-4 flex items-center justify-between">
                      <span className={`text-[8px] font-black uppercase tracking-[0.1em] ${p.status === 'Active' ? 'text-green-500' : 'text-orange-500'}`}>
                        {p.status}
                      </span>
                      <span className="text-[8px] font-black text-gray-300 uppercase">
                        SKU: {p.sku}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Empty State */}
        {!loading && filteredProducts.length === 0 && (
          <div className="text-center py-32 bg-white rounded-[40px] border border-gray-100 border-dashed">
            <Filter size={64} className="mx-auto text-gray-100 mb-6" />
            <h2 className="text-2xl font-black text-dark uppercase mb-2">No Products Found</h2>
            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">
              Try adjusting your filters or search terms.
            </p>
            <button
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
              className="mt-8 px-8 py-4 bg-primary text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/20"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShopPage;
