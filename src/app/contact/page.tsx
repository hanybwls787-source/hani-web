'use client';

import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { FaFacebook, FaTiktok, FaTelegram, FaWhatsapp, FaEnvelope, FaPaperPlane, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const EMAILJS_SERVICE_ID = 'service_bwmyqn4';
const EMAILJS_TEMPLATE_ID = 'template_2fbx45n';
const EMAILJS_PUBLIC_KEY = '36OEZRoC5UxK44RBA';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        EMAILJS_PUBLIC_KEY
      );
      setSubmitted(true);
    } catch (err) {
      console.error('EmailJS Error:', err);
      setError('حصل خطأ أثناء الإرسال، حاول تاني أو تواصل معنا على واتساب');
    } finally {
      setLoading(false);
    }
  };

  const socialLinks = [
    {
      name: 'فيسبوك',
      icon: FaFacebook,
      url: 'https://www.facebook.com/aymanmemo93?mibextid=ZbWKwL',
      color: 'from-blue-600 to-blue-700',
      shadow: 'shadow-blue-500/30',
      username: '@aymanmemo93',
      desc: 'تابعنا على فيسبوك',
    },
    {
      name: 'تيليجرام',
      icon: FaTelegram,
      url: 'https://t.me/aymanshiaka',
      color: 'from-blue-500 to-blue-600',
      shadow: 'shadow-blue-500/30',
      username: '@aymanshiaka',
      desc: 'انضم لقناتنا على تيليجرام',
    },
    {
      name: 'تيك توك',
      icon: FaTiktok,
      url: 'https://www.tiktok.com/@aymansoliman532?_t=ZS-8uo7Lbzc15E&_r=1',
      color: 'from-gray-800 to-gray-900',
      shadow: 'shadow-gray-700/30',
      username: '@aymansoliman532',
      desc: 'شوف فيديوهات التريند',
    },
    {
      name: 'واتساب',
      icon: FaWhatsapp,
      url: 'https://wa.me/201202144934',
      color: 'from-green-500 to-green-600',
      shadow: 'shadow-green-500/30',
      username: '+201202144934',
      desc: 'تواصل مباشر',
    },
  ];

  const branches = [
    {
      name: 'الفرع الأول',
      mapUrl: 'https://maps.app.goo.gl/W1gF4DE1ktgoXnDS6',
      embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3452.5!2d30.9!3d30.1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDA2JzAwLjAiTiAzMMKwNTQnMDAuMCJF!5e0!3m2!1sar!2seg!4v1620000000000!5m2!1sar!2seg',
    },
    {
      name: 'الفرع الثاني',
      mapUrl: 'https://maps.app.goo.gl/mPq2Pa55iCRiV6tZ9?g_st=awb',
      embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3452.5!2d30.95!3d30.15!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDA5JzAwLjAiTiAzMMKwNTcnMDAuMCJF!5e0!3m2!1sar!2seg!4v1620000000000!5m2!1sar!2seg',
    },
  ];

  return (
    <div className="pt-20 min-h-screen dark:bg-gray-900 bg-gray-50">
      {/* Page Header */}
      <div className="dark:bg-gray-800 bg-white py-16 px-4 text-center border-b dark:border-gray-700 border-gray-200">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 dark:bg-yellow-500/10 bg-yellow-100 dark:border-yellow-500/30 border-yellow-300 border rounded-full px-5 py-2 mb-4">
            <span className="text-yellow-600 dark:text-yellow-400 text-sm font-bold">📱 نحن هنا دايماً</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black dark:text-white text-gray-800 mb-4">
            <span className="gold-text">تواصل</span> معنا
          </h1>
          <p className="dark:text-gray-400 text-gray-500 text-lg">
            عندك سؤال؟ محتاج مساعدة؟ إحنا هنا عشانك
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

          {/* Contact Form - 3/5 */}
          <div className="lg:col-span-3">
            <div className="dark:bg-gray-800 bg-white rounded-3xl p-8 shadow-2xl dark:shadow-black/30 shadow-gray-200/80 border dark:border-gray-700 border-gray-200">
              <h2 className="text-2xl font-black dark:text-white text-gray-800 mb-2 text-right">
                ابعتلنا رسالة 💬
              </h2>
              <p className="dark:text-gray-400 text-gray-500 text-sm mb-8 text-right">
                اكتب رسالتك وهنرد عليك في أسرع وقت
              </p>

              {submitted ? (
                <div className="text-center py-10">
                  <div className="text-8xl mb-4">🎉</div>
                  <h3 className="text-2xl font-black dark:text-white text-gray-800 mb-3">تم إرسال رسالتك!</h3>
                  <p className="dark:text-gray-400 text-gray-500 mb-6">
                    شكراً ليك! الرسالة وصلت على إيميلنا وهنرد عليك في أقرب وقت 🙏
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', message: '' }); }}
                    className="btn-gold text-black font-bold px-6 py-3 rounded-xl"
                  >
                    إرسال رسالة جديدة
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" dir="rtl">
                  {error && (
                    <div className="bg-red-500/10 border border-red-500/30 text-red-500 rounded-xl px-4 py-3 text-sm text-right">
                      ⚠️ {error}
                    </div>
                  )}

                  {/* Name */}
                  <div>
                    <label className="block dark:text-gray-300 text-gray-700 font-semibold mb-2 text-sm">
                      👤 اسمك
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="ادخل اسمك هنا..."
                      className="form-input w-full dark:bg-gray-700 bg-gray-50 dark:text-white text-gray-800 dark:border-gray-600 border-gray-200 border rounded-xl px-4 py-3.5 text-base focus:outline-none focus:border-yellow-500 dark:focus:border-yellow-500 transition-all duration-300 placeholder:dark:text-gray-500 placeholder:text-gray-400"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block dark:text-gray-300 text-gray-700 font-semibold mb-2 text-sm">
                      📧 إيميلك
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="example@email.com"
                      className="form-input w-full dark:bg-gray-700 bg-gray-50 dark:text-white text-gray-800 dark:border-gray-600 border-gray-200 border rounded-xl px-4 py-3.5 text-base focus:outline-none focus:border-yellow-500 dark:focus:border-yellow-500 transition-all duration-300 placeholder:dark:text-gray-500 placeholder:text-gray-400"
                      dir="ltr"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block dark:text-gray-300 text-gray-700 font-semibold mb-2 text-sm">
                      💬 رسالتك
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="اكتب رسالتك هنا... استفسارك، اقتراحك، أو أي سؤال عندك"
                      className="form-input w-full dark:bg-gray-700 bg-gray-50 dark:text-white text-gray-800 dark:border-gray-600 border-gray-200 border rounded-xl px-4 py-3.5 text-base focus:outline-none focus:border-yellow-500 dark:focus:border-yellow-500 transition-all duration-300 placeholder:dark:text-gray-500 placeholder:text-gray-400 resize-none"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading || !formData.name || !formData.email || !formData.message}
                    className="w-full btn-gold text-black font-black text-lg py-4 px-8 rounded-2xl flex items-center justify-center gap-3 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <div className="w-6 h-6 border-2 border-t-black border-yellow-700/30 rounded-full animate-spin" />
                        <span>جاري الإرسال...</span>
                      </>
                    ) : (
                      <>
                        <FaPaperPlane className="text-xl" />
                        <span>إرسال الرسالة</span>
                      </>
                    )}
                  </button>

                  <p className="text-center text-sm dark:text-gray-500 text-gray-400">
                    ✅ الرسالة هتوصل مباشرة على إيميلنا
                  </p>
                </form>
              )}
            </div>
          </div>

          {/* Social + Contact Info + Locations - 2/5 */}
          <div className="lg:col-span-2 space-y-5">
            <div className="mb-6">
              <h2 className="text-2xl font-black dark:text-white text-gray-800 mb-2 text-right">
                تواصل عبر سوشيال ميديا 🌐
              </h2>
              <p className="dark:text-gray-400 text-gray-500 text-sm text-right">
                تابعنا على منصاتنا وكوّن جزء من عائلة شياكه
              </p>
            </div>

            {/* ✅ FIX 1: socialLinks.map مصلح - <a> tag موجوده صح */}
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center justify-between p-4 dark:bg-gray-800 bg-white rounded-2xl border dark:border-gray-700 border-gray-200 shadow-lg ${social.shadow} hover:scale-[1.02] hover:-translate-y-0.5 transition-all duration-300`}
              >
                <div className="flex flex-col items-end gap-0.5">
                  <span className="dark:text-white text-gray-800 font-bold">{social.name}</span>
                  <span className="text-yellow-500 text-sm font-medium">{social.username}</span>
                  <span className="dark:text-gray-500 text-gray-400 text-xs">{social.desc}</span>
                </div>
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${social.color} flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300`}>
                  <social.icon className="text-white text-2xl" />
                </div>
              </a>
            ))}

            {/* Contact Info */}
            <div className="dark:bg-gray-800 bg-white rounded-2xl p-5 border dark:border-gray-700 border-gray-200 shadow-lg text-right">
              <h3 className="dark:text-white text-gray-800 font-bold mb-4">معلومات التواصل 📋</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-end gap-3">
                  <div>
                    <p className="dark:text-gray-300 text-gray-700 text-sm font-medium">واتساب</p>
                    <p className="dark:text-gray-500 text-gray-400 text-xs" dir="ltr">+20 1202144934</p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
                    <FaPhone className="text-green-500 text-lg" />
                  </div>
                </div>
                <div className="flex items-center justify-end gap-3">
                  <div>
                    <p className="dark:text-gray-300 text-gray-700 text-sm font-medium">إيميل</p>
                    <p className="dark:text-gray-500 text-gray-400 text-xs">Aymansoliman93.as@gmail.com</p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-yellow-500/20 flex items-center justify-center">
                    <FaEnvelope className="text-yellow-500 text-lg" />
                  </div>
                </div>
              </div>
            </div>

            {/* ✅ FIX 2: Branches مصلحة - <a> tag موجوده + Map Embed */}
            <div className="dark:bg-gray-800 bg-white rounded-2xl p-5 border dark:border-gray-700 border-gray-200 shadow-lg text-right">
              <h3 className="dark:text-white text-gray-800 font-bold mb-4">فروعنا 📍</h3>
              <div className="flex flex-col gap-4">
                {branches.map((branch) => (
                  <div key={branch.name} className="flex flex-col gap-2">
                    {/* Map Embed */}
                    <div className="w-full h-36 rounded-xl overflow-hidden border dark:border-gray-600 border-gray-200">
                      <iframe
                        src={branch.embedUrl}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen={false}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title={branch.name}
                      />
                    </div>
                    {/* Link Button */}
                    <a
                      href={branch.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 rounded-xl dark:bg-gray-700/50 bg-gray-50 border dark:border-gray-700 border-gray-200 hover:border-yellow-500 dark:hover:border-yellow-500 transition-colors"
                    >
                      <span className="text-yellow-500 text-sm font-bold flex items-center gap-1">
                        <FaMapMarkerAlt />
                        عرض الموقع ←
                      </span>
                      <span className="dark:text-gray-300 text-gray-700 text-sm font-semibold">📍 {branch.name}</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}