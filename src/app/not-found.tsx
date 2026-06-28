import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen dark:bg-gray-900 bg-gray-50 flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-9xl mb-8">🔍</div>
        <h1 className="text-6xl font-black gold-text mb-4">404</h1>
        <h2 className="text-2xl font-bold dark:text-white text-gray-800 mb-4">الصفحة مش موجودة</h2>
        <p className="dark:text-gray-400 text-gray-500 mb-8 text-lg">المنتج أو الصفحة اللي بتدور عليها مش موجودة</p>
        <Link
          href="/"
          className="btn-gold text-black font-bold px-8 py-4 rounded-2xl text-lg inline-block"
        >
          🏠 ارجع للبيت
        </Link>
      </div>
    </div>
  );
}
