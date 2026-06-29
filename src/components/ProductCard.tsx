'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
}

const categoryImages: { [key: string]: string } = {
  'pants-1': '👖',
  'pants-2': '👖',
  'pants-3': '👖',
  'pants-4': '👖',
  'shirts-1': '👔',
  'shirts-2': '👔',
  'shirts-3': '👔',
  'shirts-4': '👔',
  'tshirt-1': '👕',
  'tshirt-2': '👕',
  'tshirt-3': '👕',
  'tshirt-4': '👕',
  'tshirt-5': '👕',
  'tshirt-6': '👕',
  'tshirt-7': '👕',
  'tshirt-8': '👕',
  'tshirt-9': '👕',
  'tshirt-10': '👕',
  'tshirt-11': '👕',
  'sneaker-1': '👟',
  'sneaker-2': '👟',
  'sneaker-3': '👟',
  'sneaker-4': '👟',
};

const categoryGradients: { [key: string]: string } = {
  pants: 'from-blue-900 via-blue-800 to-indigo-900',
  shirts: 'from-purple-900 via-purple-800 to-pink-900',
  tshirts: 'from-gray-900 via-gray-800 to-slate-900',
  sneakers: 'from-orange-900 via-orange-800 to-red-900',
};

export default function ProductCard({ product }: ProductCardProps) {
  const emoji = categoryImages[product.id] || '👕';
  const gradient = categoryGradients[product.category] || 'from-gray-900 to-gray-800';

  return (
    <div className="product-card group rounded-2xl overflow-hidden shadow-xl dark:shadow-black/40 shadow-gray-300/40 dark:bg-gray-800 bg-white border dark:border-gray-700 border-gray-200">
      {/* Product Image Area */}
      <div className={`relative h-64 bg-gradient-to-br ${gradient} flex items-center justify-center overflow-hidden`}>
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 20px 20px, white 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }} />
        </div>

        {/* Shimmer overlay on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        </div>

        {/* Actual Image or Emoji icon */}
        {product.category === 'sneakers' ? (
          <div className="text-8xl transform group-hover:scale-110 transition-transform duration-500 drop-shadow-2xl">
            {emoji}
          </div>
        ) : (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
            priority={false}
          />
        )}

        {/* Category badge */}
        <div className="absolute top-3 right-3">
          <span className="bg-yellow-500/90 text-black text-xs font-bold px-3 py-1 rounded-full">
            {product.categoryName}
          </span>
        </div>

        {/* Color dots */}
        <div className="absolute bottom-3 right-3 flex gap-1">
          {product.colors.slice(0, 3).map((color, i) => (
            <div
              key={i}
              className="w-4 h-4 rounded-full border-2 border-white/50 shadow-md"
              style={{ background: getColorHex(color) }}
              title={color}
            />
          ))}
        </div>
      </div>

      {/* Product Info */}
      <div className="p-5">
        <h3 className="text-lg font-bold dark:text-white text-gray-800 mb-2 text-right">
          {product.name}
        </h3>

        <p className="text-sm dark:text-gray-400 text-gray-500 text-right mb-3 line-clamp-2">
          {product.description}
        </p>

        {/* Sizes preview */}
        <div className="flex flex-wrap gap-1 justify-end mb-4">
          {product.sizes.slice(0, 4).map((size) => (
            <span
              key={size}
              className="text-xs dark:bg-gray-700 bg-gray-100 dark:text-gray-300 text-gray-600 px-2 py-1 rounded-md font-medium"
            >
              {size}
            </span>
          ))}
          {product.sizes.length > 4 && (
            <span className="text-xs text-yellow-500 font-bold px-2 py-1">+{product.sizes.length - 4}</span>
          )}
        </div>

        {/* Details Button */}
        <Link
          href={`/product/${product.id}`}
          className="block w-full text-center btn-gold text-white font-bold py-3 px-6 rounded-xl text-base transition-all duration-300"
        >
          ✨ اضغط للتفاصيل
        </Link>
      </div>
    </div>
  );
}

function getColorHex(colorName: string): string {
  const colorMap: { [key: string]: string } = {
    'أزرق غامق': '#1e3a5f',
    'أزرق فاتح': '#4a90d9',
    'أسود': '#1a1a1a',
    'بيج': '#c9a96e',
    'أخضر زيتي': '#556b2f',
    'رمادي': '#808080',
    'كحلي': '#1c2951',
    'أبيض': '#f5f5f5',
    'كاكي': '#8b7355',
    'أحمر': '#c0392b',
    'أخضر داكن': '#1a5c2a',
    'بورجاندي': '#800020',
    'أصفر': '#f0c040',
    'أزرق سماوي': '#87ceeb',
    'أخضر نيون': '#39ff14',
    'أحمر رياضي': '#e74c3c',
    'أزرق رياضي': '#2980b9',
    'أخضر زهور': '#27ae60',
    'أخضر نخيل': '#228b22',
    'أصفر زهور': '#f1c40f',
    'أبيض وأسود': '#888888',
    'أحمر مربعات': '#c0392b',
    'أزرق مربعات': '#2c3e8c',
    'أخضر مربعات': '#27ae60',
    'أبيض بطباعة': '#e8e8e8',
    'أسود بطباعة': '#2c2c2c',
    'رمادي بطباعة': '#7f7f7f',
    'برتقالي': '#e67e22',
  };
  return colorMap[colorName] || '#888888';
}
