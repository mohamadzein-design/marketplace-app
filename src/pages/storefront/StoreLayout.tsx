import { useState } from 'react';
import { Search, ShoppingCart, User, Globe, Menu, ChevronDown } from 'lucide-react';
import { useNavigate, Outlet } from 'react-router-dom';

export default function StoreLayout() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    'Lifestyle', 'Men Shoes', 'Women Shoes', 'Accessories',
    'Men Clothing', 'Women Bags', 'Men Bags', 'Women Clothing',
    'Girls', 'Boys', 'Global Purchase'
  ];

  const infoLinks = ['About PICKPICK', 'Exchange and Cooperation', 'FAQ', 'Download the App'];

  return (
    <div className="min-h-screen bg-[#f5f5f5] font-sans">


      {/* 1. الهيدر الرئيسي */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto px-4 h-16 flex items-center justify-between gap-4">

          {/* الشعار */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/store')}>
            <div className="w-8 h-8 bg-black text-white flex items-center justify-center rounded font-bold text-lg">P</div>
            <span className="font-bold text-xl hidden md:block">PICKPICK</span>
          </div>

          {/* شريط البحث */}
          <div className="flex-1 max-w-2xl flex items-center border-2 border-gray-300 rounded-full overflow-hidden">
            <div className="pl-4 text-gray-400"><Search size={18} /></div>
            <input
              type="text"
              placeholder="2-hour express delivery & on-time delivery"
              className="w-full px-3 py-2 outline-none text-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-2 text-sm font-medium border-l border-gray-300">
              Search
            </button>
          </div>

          {/* الأيقونات */}
          <div className="flex items-center gap-4 text-gray-600">
            <button className="flex flex-col items-center hover:text-black">
              <Globe size={20} />
              <span className="text-[10px] mt-1">EN</span>
            </button>
            <button className="flex flex-col items-center hover:text-black">
              <User size={20} />
              <span className="text-[10px] mt-1">Account</span>
            </button>
            <button className="flex flex-col items-center hover:text-black relative">
              <ShoppingCart size={20} />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
              <span className="text-[10px] mt-1">Cart</span>
            </button>
          </div>
        </div>
        {/* 2. الشريط الأزرق المتحرك (Marquee) */}
        <div className="bg-[#e0f2fe] text-[#0369a1] text-xs py-2 overflow-hidden flex whitespace-nowrap border-b border-blue-200">
          <div className="animate-marquee inline-block">
            PICKPICK can strengthen its global market position through technological empowerment and ecosystem expansion, while also driving shopping trends. Start your first business now in PICKPICK! &nbsp;&nbsp;&nbsp;
          </div>
        </div>

      </header>

      {/* 3. المحتوى الرئيسي (يجمع السايدبار مع الصفحة) */}
      <div className="max-w-[1400px] mx-auto flex gap-6 px-4 py-6">

        {/* القائمة الجانبية */}
        <aside className="w-64 flex-shrink-0 hidden md:block">
          <div className="bg-white rounded-lg shadow-sm overflow-hidden sticky top-24">
            <div className="p-4 border-b border-gray-100">
              <h3 className="font-semibold text-gray-800 flex items-center gap-2"><Menu size={16} /> Categories</h3>
            </div>
            <ul className="text-sm text-gray-600 py-2">
              {categories.map((cat, idx) => (
                <li key={idx} className="px-4 py-2 hover:bg-gray-50 hover:text-red-600 cursor-pointer transition-colors">
                  {cat}
                </li>
              ))}
            </ul>

            <div className="p-4 border-t border-gray-100 mt-2">
              <h3 className="font-semibold text-gray-800 mb-2">Information</h3>
              <ul className="text-xs text-gray-500 space-y-2">
                {infoLinks.map((link, idx) => (
                  <li key={idx} className="hover:text-red-600 cursor-pointer">{link}</li>
                ))}
              </ul>
            </div>
          </div>
        </aside>

        {/* محتوى الصفحة (يلي رح يتغير) */}
        <main className="flex-1 min-w-0">
          <Outlet />
        </main>

      </div>

      {/* 4. الزر العائم (Assistant) */}
      <button className="fixed bottom-10 right-10 bg-[#1d8cf8] hover:bg-blue-600 text-white flex flex-col items-center justify-center w-16 h-16 rounded-full shadow-lg z-50 transition-transform hover:scale-105">
        <div className="text-xl font-bold">🎧</div>
        <span className="text-[10px] mt-1">Assistant</span>
      </button>

    </div>
  );
}