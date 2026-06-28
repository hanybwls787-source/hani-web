'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { FaFacebook, FaTiktok, FaTelegram, FaArrowLeft, FaStar, FaShippingFast, FaShieldAlt, FaTags } from 'react-icons/fa';
import { GiClothes, GiRunningShoe, GiShirt } from 'react-icons/gi';

export default function HomePage() {
  const [loaded, setLoaded] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="overflow-hidden">
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-screen flex flex-col items-center justify-center dark:bg-gray-900 bg-gray-50 hero-pattern overflow-hidden">
        {/* Animated background blobs */}
        <div className="absolute top-20 right-10 w-72 h-72 rounded-full opacity-20 dark:opacity-10"
          style={{ background: 'radial-gradient(circle, #d4a017 0%, transparent 70%)', filter: 'blur(40px)', animation: 'float 6s ease-in-out infinite' }}
        />
        <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full opacity-20 dark:opacity-10"
          style={{ background: 'radial-gradient(circle, #d4a017 0%, transparent 70%)', filter: 'blur(60px)', animation: 'float 8s ease-in-out infinite reverse' }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5"
          style={{ background: 'radial-gradient(circle, #d4a017 0%, transparent 70%)', filter: 'blur(80px)' }}
        />

        {/* Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto pt-24 md:pt-0">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 dark:bg-yellow-500/10 bg-yellow-100 dark:border-yellow-500/30 border-yellow-300 border rounded-full px-5 py-2.5 mb-6 transition-all duration-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'
              }`}
          >
            <FaStar className="text-yellow-500 text-sm" />
            <span className="text-yellow-600 dark:text-yellow-400 text-sm font-bold">الأفضل في مصر 2025</span>
            <FaStar className="text-yellow-500 text-sm" />
          </div>

          {/* Main Title */}
          <h1
            className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-4 transition-all duration-700 delay-100 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
          >
            <span className="gold-text">شياكه</span>
            <br />
            <span className="dark:text-white text-gray-800">للملابس</span>
          </h1>

          {/* Tagline */}
          <p
            className={`text-2xl sm:text-3xl md:text-4xl font-bold dark:text-gray-200 text-gray-700 mb-4 transition-all duration-700 delay-200 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
          >
            🎉 أهلاً وسهلاً بكم
          </p>

          {/* Sub tagline */}
          <p
            className={`text-xl sm:text-2xl dark:text-gray-400 text-gray-500 mb-8 leading-relaxed transition-all duration-700 delay-300 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
          >
            أحدث الموديلات &nbsp;•&nbsp; أفضل الخامات &nbsp;•&nbsp; أحسن الأسعار
          </p>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 transition-all duration-700 delay-400 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
          >
            <Link
              href="/clothes"
              className="group btn-gold text-black font-black text-lg px-8 py-4 rounded-2xl flex items-center gap-3 shadow-2xl shadow-yellow-500/25"
            >
              <GiClothes className="text-2xl" />
              تصفح الملابس
              <FaArrowLeft className="group-hover:-translate-x-2 transition-transform duration-300" />
            </Link>
            <Link
              href="/contact"
              className="text-lg px-8 py-4 rounded-2xl font-bold dark:bg-white/10 bg-gray-800/10 dark:text-white text-gray-800 dark:border-white/20 border-gray-300 border hover:dark:bg-white/20 hover:bg-gray-800/20 transition-all duration-300"
            >
              تواصل معنا
            </Link>
          </div>

          {/* Social Media Links */}
          <div
            className={`flex gap-5 justify-center mb-16 transition-all duration-700 delay-500 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
          >
            <span className="dark:text-gray-500 text-gray-400 self-center text-sm font-medium">تابعنا:</span>
            <a
              href="https://www.facebook.com/aymanmemo93?mibextid=ZbWKwL"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon group w-12 h-12 rounded-2xl bg-blue-600 hover:bg-blue-500 flex items-center justify-center shadow-lg shadow-blue-600/30"
              aria-label="فيسبوك"
            >
              <FaFacebook className="text-white text-xl" />
            </a>
            <a
              href="https://t.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon w-12 h-12 rounded-2xl bg-blue-500 hover:bg-blue-400 flex items-center justify-center shadow-lg shadow-blue-550/30"
              aria-label="تيليجرام"
            >
              <FaTelegram className="text-white text-xl" />
            </a>
            <a
              href="https://www.tiktok.com/@aymansoliman532?_t=ZS-8uo7Lbzc15E&_r=1"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon w-12 h-12 rounded-2xl bg-gray-900 dark:bg-gray-800 hover:bg-gray-700 border dark:border-gray-600 border-gray-300 flex items-center justify-center shadow-lg"
              aria-label="تيك توك"
            >
              <FaTiktok className="text-white text-xl" />
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="dark:text-gray-500 text-gray-400 text-xs">اسكرول للأسفل</span>
          <div className="w-6 h-10 rounded-full border-2 dark:border-gray-600 border-gray-400 flex items-start justify-center p-1">
            <div className="w-1.5 h-3 rounded-full dark:bg-gray-500 bg-gray-400 animate-bounce" />
          </div>
        </div>
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section className="py-20 dark:bg-gray-800 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black dark:text-white text-gray-800 mb-4">
              لماذا <span className="gold-text">شياكه؟</span>
            </h2>
            <p className="dark:text-gray-400 text-gray-500 text-lg">نقدم لك التميز في كل تفصيلة</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: FaStar,
                title: 'جودة عالية',
                desc: 'نختار أفضل الخامات لنضمن لك راحة وأناقة تدوم',
                color: 'from-yellow-500 to-yellow-600',
                bg: 'dark:bg-yellow-500/10 bg-yellow-50',
              },
              {
                icon: FaTags,
                title: 'أسعار مناسبة',
                desc: 'أفضل الأسعار التنافسية في السوق بجودة لا تحتمل المقارنة',
                color: 'from-green-500 to-green-600',
                bg: 'dark:bg-green-500/10 bg-green-50',
              },
              {
                icon: GiShirt,
                title: 'أحدث الموديلات',
                desc: 'دايماً في الترند - نستورد أحدث تصميمات الموضة العالمية',
                color: 'from-purple-500 to-purple-600',
                bg: 'dark:bg-purple-500/10 bg-purple-50',
              },
              {
                icon: FaShieldAlt,
                title: 'ضمان الجودة',
                desc: 'نضمن رضاءك الكامل عن كل قطعة تشتريها منا',
                color: 'from-blue-500 to-blue-600',
                bg: 'dark:bg-blue-500/10 bg-blue-50',
              },
            ].map((feature, i) => (
              <div
                key={i}
                className={`${feature.bg} rounded-2xl p-6 text-center border dark:border-transparent border-gray-100 hover:scale-105 transition-transform duration-300 shadow-sm`}
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                  <feature.icon className="text-white text-2xl" />
                </div>
                <h3 className="font-bold dark:text-white text-gray-800 text-lg mb-2">{feature.title}</h3>
                <p className="dark:text-gray-400 text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CATEGORIES PREVIEW ===== */}
      <section className="py-20 dark:bg-gray-900 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black dark:text-white text-gray-800 mb-4">
              تشكيلتنا <span className="gold-text">المميزة</span>
            </h2>
            <p className="dark:text-gray-400 text-gray-500 text-lg">اختار من أحدث صيحات الموضة</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { emoji: '👖', name: 'بنطلونات', count: '4 موديلات', color: 'from-blue-900 to-indigo-900', cat: 'pants' },
              { emoji: '👔', name: 'قمصان', count: '4 موديلات', color: 'from-purple-900 to-pink-900', cat: 'shirts' },
              { emoji: '👕', name: 'تيشرتات', count: '5 موديلات', color: 'from-gray-900 to-slate-900', cat: 'tshirts' },
              { emoji: '👟', name: 'كوتشيهات', count: '4 موديلات', color: 'from-orange-900 to-red-900', cat: 'sneakers' },
            ].map((cat, i) => (
              <Link
                key={i}
                href={`/clothes#${cat.cat}`}
                className={`group relative bg-gradient-to-br ${cat.color} rounded-2xl p-6 text-center hover:scale-105 transition-all duration-300 shadow-xl overflow-hidden`}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                  style={{ background: 'radial-gradient(circle at center, #d4a017, transparent)' }}
                />
                <div className="text-6xl mb-3 transform group-hover:scale-110 transition-transform duration-300">{cat.emoji}</div>
                <h3 className="text-white font-bold text-lg mb-1">{cat.name}</h3>
                <p className="text-gray-400 text-sm">{cat.count}</p>
                <div className="mt-3 inline-flex items-center gap-1 text-yellow-400 text-sm font-semibold">
                  شوف الكل
                  <FaArrowLeft className="text-xs group-hover:-translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/clothes"
              className="btn-gold text-black font-black text-lg px-10 py-4 rounded-2xl inline-flex items-center gap-3 shadow-2xl shadow-yellow-500/25"
            >
              <GiClothes className="text-2xl" />
              شوف كل المنتجات
              <FaArrowLeft className="group-hover:-translate-x-2 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== STATS SECTION ===== */}
      <section className="py-20 dark:bg-gray-800 bg-white" ref={statsRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: '500+', label: 'عميل سعيد', icon: '😊' },
              { num: '100+', label: 'موديل متاح', icon: '👕' },
              { num: '4', label: 'فئات ملابس', icon: '🏷️' },
              { num: '5★', label: 'تقييم العملاء', icon: '⭐' },
            ].map((stat, i) => (
              <div key={i} className="group">
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-4xl md:text-5xl font-black gold-text mb-2">{stat.num}</div>
                <div className="dark:text-gray-400 text-gray-500 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="py-20 relative overflow-hidden dark:bg-gray-900 bg-gray-50">
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(135deg, rgba(212,160,23,0.1) 0%, transparent 50%, rgba(212,160,23,0.05) 100%)',
        }} />
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl md:text-5xl font-black dark:text-white text-gray-800 mb-6">
            جاهز تعمل <span className="gold-text">لوك مميز؟</span> 🔥
          </h2>
          <p className="dark:text-gray-400 text-gray-500 text-xl mb-10">
            شوف أحدث تشكيلتنا دلوقتي وابدأ تجمعلك ستايل يفرق
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/clothes"
              className="btn-gold text-black font-black text-xl px-10 py-5 rounded-2xl shadow-2xl shadow-yellow-500/30 flex items-center justify-center gap-3"
            >
              🛍️ تسوق الآن
            </Link>
            <Link
              href="/contact"
              className="text-xl px-10 py-5 rounded-2xl font-bold dark:bg-white/10 bg-gray-800/10 dark:text-white text-gray-800 dark:border-white/20 border-gray-300 border flex items-center justify-center gap-3 hover:dark:bg-white/20 hover:bg-gray-800/20 transition-all duration-300"
            >
              📱 تواصل معنا
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
