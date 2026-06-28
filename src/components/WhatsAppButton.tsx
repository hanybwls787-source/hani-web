'use client';

import { useState, useEffect } from 'react';
import { FaWhatsapp } from 'react-icons/fa';

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappNumber = '201000000000'; // رقم الواتساب
  const message = encodeURIComponent('مرحباً، أريد الاستفسار عن المنتجات');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-6 left-6 z-50 transition-all duration-500 ${
        visible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-16 scale-50 pointer-events-none'
      }`}
      aria-label="تواصل عبر واتساب"
    >
      <div className="relative float-wa">
        {/* Pulse rings */}
        <div className="absolute inset-0 rounded-full bg-green-500 opacity-40 animate-ping" />
        <div
          className="absolute inset-0 rounded-full bg-green-400 opacity-30"
          style={{ animation: 'pulseRing 2s ease-out infinite 0.5s' }}
        />

        {/* Main button */}
        <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-2xl shadow-green-500/50 hover:shadow-green-500/70 hover:scale-110 transition-all duration-300">
          <FaWhatsapp className="text-white text-3xl" />
        </div>

        {/* Tooltip */}
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 whitespace-nowrap bg-gray-900 text-white text-sm px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none">
          تواصل معنا
        </div>
      </div>
    </a>
  );
}
