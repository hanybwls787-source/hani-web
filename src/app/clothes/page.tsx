'use client';

import { useState } from 'react';
import { products, categories } from '@/data/products';
import ProductCard from '@/components/ProductCard';

export default function ClothesPage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredProducts = activeCategory
    ? products.filter((p) => p.category === activeCategory)
    : products;

  return (
    <div className="pt-20 min-h-screen dark:bg-gray-900 bg-gray-50">
      {/* Page Header */}
      <div className="dark:bg-gray-800 bg-white py-16 px-4 text-center border-b dark:border-gray-700 border-gray-200">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 dark:bg-yellow-500/10 bg-yellow-100 dark:border-yellow-500/30 border-yellow-300 border rounded-full px-5 py-2 mb-4">
            <span className="text-yellow-600 dark:text-yellow-400 text-sm font-bold">✨ تشكيلة 2025</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black dark:text-white text-gray-800 mb-4">
            كل <span className="gold-text">الملابس</span>
          </h1>
          <p className="dark:text-gray-400 text-gray-500 text-lg">
            اختار من أحدث التشكيلات بأفضل الخامات وأسعار لا تقارن
          </p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="sticky top-16 md:top-20 z-40 dark:bg-gray-900/95 bg-gray-50/95 backdrop-blur-md border-b dark:border-gray-700 border-gray-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide justify-center flex-wrap">
            <button
              id="filter-all"
              onClick={() => setActiveCategory(null)}
              className={`flex-shrink-0 px-6 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ${
                !activeCategory
                  ? 'btn-gold text-black shadow-lg shadow-yellow-500/25'
                  : 'dark:bg-gray-800 bg-white dark:text-gray-300 text-gray-600 dark:hover:bg-gray-700 hover:bg-gray-100 border dark:border-gray-700 border-gray-200'
              }`}
            >
              🌟 الكل
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                id={`filter-${cat.id}`}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex-shrink-0 flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'btn-gold text-black shadow-lg shadow-yellow-500/25'
                    : 'dark:bg-gray-800 bg-white dark:text-gray-300 text-gray-600 dark:hover:bg-gray-700 hover:bg-gray-100 border dark:border-gray-700 border-gray-200'
                }`}
              >
                <span>{cat.icon}</span>
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {activeCategory ? (
          // Single category view
          <div>
            {categories
              .filter((c) => c.id === activeCategory)
              .map((cat) => (
                <div key={cat.id}>
                  <div className="flex items-center gap-3 mb-8 border-b dark:border-gray-700 border-gray-200 pb-4">
                    <span className="text-4xl">{cat.icon}</span>
                    <div>
                      <h2 className="text-3xl font-black dark:text-white text-gray-800">{cat.name}</h2>
                      <p className="dark:text-gray-400 text-gray-500 text-sm">{cat.description}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {products
                      .filter((p) => p.category === cat.id)
                      .map((product) => (
                        <ProductCard key={product.id} product={product} />
                      ))}
                  </div>
                </div>
              ))}
          </div>
        ) : (
          // All categories view
          <div className="space-y-16">
            {categories.map((cat) => (
              <div key={cat.id} id={cat.id}>
                {/* Category Header */}
                <div className="flex items-center justify-between mb-8 border-b dark:border-gray-700 border-gray-200 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl">{cat.icon}</span>
                    <div>
                      <h2 className="text-3xl font-black dark:text-white text-gray-800">{cat.name}</h2>
                      <p className="dark:text-gray-400 text-gray-500 text-sm">{cat.description}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setActiveCategory(cat.id)}
                    className="text-yellow-500 hover:text-yellow-400 font-bold text-sm hidden sm:block transition-colors"
                  >
                    شوف الكل ←
                  </button>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {products
                    .filter((p) => p.category === cat.id)
                    .map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
