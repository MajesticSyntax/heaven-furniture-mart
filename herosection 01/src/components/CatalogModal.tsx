import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, ShoppingBag, Star, Sparkles, Filter } from 'lucide-react';
import { CATALOG_PRODUCTS } from '../data/furnitureData';
import { CatalogProduct } from '../types';

interface CatalogModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedProductName?: string | null;
  onOpenContact: () => void;
}

export const CatalogModal: React.FC<CatalogModalProps> = ({
  isOpen,
  onClose,
  selectedProductName,
  onOpenContact,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProduct, setActiveProduct] = useState<CatalogProduct | null>(null);
  const [addedItems, setAddedItems] = useState<string[]>([]);

  const categories = ['All', 'Sofas & Couches', 'Armchairs', 'Coffee Tables', 'Sets & Suites'];

  const filtered = selectedCategory === 'All'
    ? CATALOG_PRODUCTS
    : CATALOG_PRODUCTS.filter((p) => p.category === selectedCategory);

  const toggleAdd = (id: string) => {
    if (addedItems.includes(id)) {
      setAddedItems(addedItems.filter((i) => i !== id));
    } else {
      setAddedItems([...addedItems, id]);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="catalog-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-neutral-950/40 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            id="catalog-modal-content"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-5xl max-h-[90vh] bg-[#fbf8f3] rounded-[32px] shadow-2xl border border-neutral-200/80 overflow-hidden flex flex-col z-10"
          >
            {/* Modal Header */}
            <div className="px-6 sm:px-10 py-6 border-b border-neutral-200 flex items-center justify-between bg-white/70 backdrop-blur-md">
              <div>
                <span className="text-[10px] font-bold tracking-[0.25em] text-neutral-500 uppercase">
                  HEAVEN CURATED CATALOG
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
                  Handcrafted Living Collection
                </h2>
              </div>

              <div className="flex items-center space-x-3">
                {addedItems.length > 0 && (
                  <button
                    onClick={onOpenContact}
                    className="flex items-center space-x-1.5 px-4 py-2 bg-amber-900 hover:bg-amber-950 text-white rounded-full text-xs font-semibold shadow-sm transition-colors"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Inquire Suite ({addedItems.length})</span>
                  </button>
                )}
                <button
                  id="close-catalog-btn"
                  onClick={onClose}
                  className="p-2 rounded-full text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div className="px-6 sm:px-10 py-3 bg-neutral-100/60 border-b border-neutral-200 flex items-center gap-2 overflow-x-auto">
              <span className="text-xs font-semibold text-neutral-500 mr-2 flex items-center">
                <Filter className="w-3.5 h-3.5 mr-1" /> Filters:
              </span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? 'bg-neutral-900 text-white shadow-sm'
                      : 'bg-white/80 text-neutral-600 hover:text-neutral-900 border border-neutral-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Products Grid */}
            <div className="p-6 sm:p-10 overflow-y-auto flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
              {filtered.map((product) => {
                const isAdded = addedItems.includes(product.id);
                return (
                  <div
                    key={product.id}
                    className="bg-white rounded-2xl p-5 border border-neutral-200/70 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between group"
                  >
                    <div>
                      <div className="relative w-full h-52 overflow-hidden rounded-xl bg-neutral-100 mb-4">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-bold text-neutral-900 shadow-sm">
                          ${product.price}
                        </span>
                      </div>

                      <div className="flex items-center space-x-2 text-xs text-amber-900 font-semibold mb-1">
                        <span className="bg-amber-50 px-2 py-0.5 rounded-md">{product.category}</span>
                        <div className="flex items-center text-amber-700">
                          <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500 mr-1" />
                          <span>{product.rating} ({product.reviewsCount})</span>
                        </div>
                      </div>

                      <h3 className="text-lg font-bold text-neutral-900 mb-1.5">{product.name}</h3>
                      <p className="text-xs text-neutral-600 leading-relaxed mb-4">{product.description}</p>

                      <div className="space-y-1 text-xs text-neutral-500 bg-neutral-50 p-2.5 rounded-lg mb-4">
                        <p><strong>Timber:</strong> {product.woodType}</p>
                        <p><strong>Dimensions:</strong> {product.dimensions}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 pt-2">
                      <button
                        onClick={() => toggleAdd(product.id)}
                        className={`flex-1 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all ${
                          isAdded
                            ? 'bg-emerald-900 text-white shadow-sm'
                            : 'bg-neutral-900 hover:bg-neutral-800 text-white'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>Reserved in Suite</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-4 h-4" />
                            <span>Request Custom Quote</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Modal Footer */}
            <div className="px-6 sm:px-10 py-4 bg-white/60 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500">
              <span>All pieces include 10-year master carpenter guarantee and white-glove setup.</span>
              <button
                onClick={onOpenContact}
                className="mt-2 sm:mt-0 font-semibold text-amber-950 hover:underline"
              >
                Schedule Virtual Room Fitting &rarr;
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
