'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaWhatsapp, FaArrowRight, FaCheckCircle } from 'react-icons/fa';
import { Product } from '@/data/products';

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

const categoryEmojis: { [key: string]: string } = {
  pants: '👖',
  shirts: '👔',
  tshirts: '👕',
  sneakers: '👟',
};

const categoryGradients: { [key: string]: string } = {
  pants: 'from-blue-900 via-blue-800 to-indigo-900',
  shirts: 'from-purple-900 via-purple-800 to-pink-900',
  tshirts: 'from-gray-900 via-gray-800 to-slate-900',
  sneakers: 'from-orange-900 via-orange-800 to-red-900',
};

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailClient({ product, relatedProducts }: ProductDetailClientProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  const whatsappNumber = '201202144934';
  const message = encodeURIComponent(
    `مرحباً 👋\nأريد الاستفسار عن: ${product.name}\n${selectedSize ? `المقاس: ${selectedSize}` : ''}\n${selectedColor ? `اللون: ${selectedColor}` : ''}\nشكراً جزيلاً 🙏`
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  const emoji = categoryEmojis[product.category] || '👕';
  const gradient = categoryGradients[product.category] || 'from-gray-900 to-gray-800';

  return (
    <div className="pt-20 min-h-screen dark:bg-gray-900 bg-gray-50">
      {/* Breadcrumb */}
      <div className="dark:bg-gray-800 bg-white border-b dark:border-gray-700 border-gray-200 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm dark:text-gray-400 text-gray-500">
            <Link href="/" className="hover:text-yellow-500 transition-colors">البيت</Link>
            <span>/</span>
            <Link href="/clothes" className="hover:text-yellow-500 transition-colors">الملابس</Link>
            <span>/</span>
            <span className="dark:text-white text-gray-800 font-medium">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product visual */}
          <div className="space-y-4">
            <div className="relative h-96 md:h-[500px] rounded-3xl overflow-hidden shadow-2xl bg-gray-100 dark:bg-gray-800">
              {product.category === 'sneakers' ? (
                <div className={`w-full h-full bg-gradient-to-br ${gradient} flex items-center justify-center relative`}>
                  {/* Pattern */}
                  <div className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: 'radial-gradient(circle at 20px 20px, white 1px, transparent 0)',
                      backgroundSize: '40px 40px',
                    }}
                  />
                  {/* Glow */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-64 h-64 rounded-full opacity-20"
                      style={{ background: 'radial-gradient(circle, #d4a017, transparent)', filter: 'blur(40px)' }}
                    />
                  </div>
                  {/* Emoji */}
                  <div className="text-[10rem] md:text-[14rem] drop-shadow-2xl float-wa">{emoji}</div>
                </div>
              ) : (
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover w-full h-full"
                  priority
                />
              )}

              {/* Category badge */}
              <div className="absolute top-4 right-4 z-10">
                <span className="bg-yellow-500 text-black text-sm font-bold px-4 py-1.5 rounded-full shadow-lg">
                  {product.categoryName}
                </span>
              </div>
            </div>

            {/* Color swatches display */}
            <div className="dark:bg-gray-800 bg-white rounded-2xl p-4 border dark:border-gray-700 border-gray-200">
              <p className="dark:text-gray-400 text-gray-500 text-sm mb-3 text-right">الألوان المتاحة</p>
              <div className="flex gap-3 justify-end flex-wrap">
                {product.colors.map((color, i) => (
                  <div
                    key={i}
                    onClick={() => setSelectedColor(color === selectedColor ? null : color)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-xl cursor-pointer border-2 transition-all duration-200 ${selectedColor === color
                        ? 'border-yellow-500 dark:bg-gray-700 bg-gray-100'
                        : 'border-transparent dark:bg-gray-700/50 bg-gray-50 hover:border-gray-400'
                      }`}
                  >
                    <div
                      className="w-5 h-5 rounded-full shadow-md border border-white/30 flex-shrink-0"
                      style={{ background: getColorHex(color) }}
                    />
                    <span className="text-sm dark:text-gray-300 text-gray-700 font-medium">{color}</span>
                    {selectedColor === color && <FaCheckCircle className="text-yellow-500 text-xs" />}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            {/* Title */}
            <div>
              <h1 className="text-3xl md:text-4xl font-black dark:text-white text-gray-800 mb-3 text-right">
                {product.name}
              </h1>
              <p className="dark:text-gray-400 text-gray-500 text-lg text-right leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Sizes */}
            <div className="dark:bg-gray-800 bg-white rounded-2xl p-5 border dark:border-gray-700 border-gray-200">
              <h3 className="dark:text-white text-gray-800 font-bold text-lg mb-3 text-right flex items-center justify-end gap-2">
                المقاسات المتاحة
                <span className="text-xl">📏</span>
              </h3>
              <div className="flex flex-wrap gap-3 justify-end">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size === selectedSize ? null : size)}
                    className={`min-w-[52px] py-2 px-3 rounded-xl font-bold text-base border-2 transition-all duration-200 ${selectedSize === size
                        ? 'bg-yellow-500 border-yellow-500 text-black shadow-lg shadow-yellow-500/30'
                        : 'dark:bg-gray-700 bg-gray-50 dark:border-gray-600 border-gray-200 dark:text-gray-300 text-gray-700 dark:hover:border-yellow-500 hover:border-yellow-400'
                      }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Materials */}
            <div className="dark:bg-gray-800 bg-white rounded-2xl p-5 border dark:border-gray-700 border-gray-200">
              <h3 className="dark:text-white text-gray-800 font-bold text-lg mb-3 text-right flex items-center justify-end gap-2">
                الخامات والمواد
                <span className="text-xl">✨</span>
              </h3>
              <div className="space-y-2">
                {product.materials.map((material, i) => (
                  <div key={i} className="flex items-center justify-end gap-2">
                    <span className="dark:text-gray-300 text-gray-700 text-sm">{material}</span>
                    <FaCheckCircle className="text-green-500 text-sm flex-shrink-0" />
                  </div>
                ))}
              </div>
            </div>

            {/* Ask about price note */}
            <div className="dark:bg-yellow-500/10 bg-yellow-50 border dark:border-yellow-500/30 border-yellow-300 rounded-2xl p-4 text-right">
              <p className="text-yellow-600 dark:text-yellow-400 font-bold mb-1">💰 للاستفسار عن السعر</p>
              <p className="text-yellow-600/80 dark:text-yellow-400/80 text-sm">تواصل معنا على واتساب للحصول على أفضل سعر وعروض حصرية!</p>
            </div>

            {/* WhatsApp Inquiry Button */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center py-5 px-8 rounded-2xl font-black text-xl text-white shadow-2xl shadow-green-500/30 transition-all duration-300 hover:shadow-green-500/50 hover:scale-[1.02]"
              style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}
            >
              <div className="flex items-center justify-center gap-3">
                <FaWhatsapp className="text-3xl" />
                <span>استفسر على واتساب</span>
              </div>
              <p className="text-sm text-green-100 font-normal mt-1">اسأل عن السعر والتوفر</p>
            </a>

            {/* Back button */}
            <Link
              href="/clothes"
              className="flex items-center justify-center gap-2 dark:text-gray-400 text-gray-500 hover:text-yellow-500 transition-colors font-medium"
            >
              <FaArrowRight />
              العودة لكل الملابس
            </Link>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-black dark:text-white text-gray-800 mb-6 text-right">
              منتجات مشابهة 👀
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedProducts.map((rp) => {
                const rpEmoji = categoryEmojis[rp.category] || '👕';
                const rpGradient = categoryGradients[rp.category] || 'from-gray-900 to-gray-800';
                return (
                  <Link
                    key={rp.id}
                    href={`/product/${rp.id}`}
                    className="group dark:bg-gray-800 bg-white rounded-2xl overflow-hidden border dark:border-gray-700 border-gray-200 hover:scale-105 transition-all duration-300 shadow-lg"
                  >
                    <div className="relative h-40 bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden">
                      {rp.category === 'sneakers' ? (
                        <div className={`w-full h-full bg-gradient-to-br ${rpGradient} flex items-center justify-center text-7xl`}>
                          {rpEmoji}
                        </div>
                      ) : (
                        <Image
                          src={rp.image}
                          alt={rp.name}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                        />
                      )}
                    </div>
                    <div className="p-4 text-right">
                      <h3 className="dark:text-white text-gray-800 font-bold">{rp.name}</h3>
                      <p className="text-yellow-500 text-sm mt-1 font-semibold">اضغط للتفاصيل ←</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
