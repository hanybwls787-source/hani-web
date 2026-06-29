import Link from 'next/link';
import { FaFacebook, FaTiktok, FaTelegram, FaWhatsapp } from 'react-icons/fa';
import { GiClothes } from 'react-icons/gi';

export default function Footer() {
  return (
    <footer className="dark:bg-gray-950 bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div className="text-center md:text-right">
            <div className="flex items-center justify-center md:justify-end gap-3 mb-4">
              <span className="text-2xl font-black gold-text">شياكه للملابس</span>
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center">
                <GiClothes className="text-white text-2xl" />
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              أحدث الموديلات وأفضل الخامات وأحسن الأسعار. نقدم لكم ملابس شبابية وأطفال بجودة عالية.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h3 className="text-yellow-500 font-bold text-lg mb-4">روابط سريعة</h3>
            <div className="flex flex-col gap-2">
              <Link href="/" className="text-gray-400 hover:text-yellow-400 transition-colors">البيت</Link>
              <Link href="/clothes" className="text-gray-400 hover:text-yellow-400 transition-colors">الملابس</Link>
              <Link href="/contact" className="text-gray-400 hover:text-yellow-400 transition-colors">تواصل</Link>
            </div>
          </div>

          {/* Social Media */}
          <div className="text-center md:text-left">
            <h3 className="text-yellow-500 font-bold text-lg mb-4">تابعنا على</h3>
            <div className="flex gap-4 justify-center md:justify-start">
              <a
                href="https://www.facebook.com/aymanmemo93?mibextid=ZbWKwL"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center hover:bg-blue-500 shadow-lg"
                aria-label="فيسبوك"
              >
                <FaFacebook className="text-white text-lg" />
              </a>
              <a
                href="https://t.me/aymanshiaka"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center hover:bg-blue-400 shadow-lg"
                aria-label="تيليجرام"
              >
                <FaTelegram className="text-white text-lg" />
              </a>
              <a
                href="https://www.tiktok.com/@aymansoliman532?_t=ZS-8uo7Lbzc15E&_r=1"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 shadow-lg"
                aria-label="تيك توك"
              >
                <FaTiktok className="text-white text-lg" />
              </a>
              <a
                href="https://wa.me/201202144934"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon w-10 h-10 rounded-full bg-green-600 flex items-center justify-center hover:bg-green-500 shadow-lg"
                aria-label="واتساب"
              >
                <FaWhatsapp className="text-white text-lg" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-6 text-center">
          <p className="text-gray-500 text-sm">
            © 2026 شياكه للملابس. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}
