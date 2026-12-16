import { useState } from 'react';
import { Search, ShoppingCart, User, Globe, Menu, X } from 'lucide-react';
import { useNavigate, Outlet } from 'react-router-dom';
import { useCart } from './CartContext';
import ChatModal from './ChatModal';

export default function StoreLayout() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const { cart } = useCart();
  const [isChatOpen, setIsChatOpen] = useState(false);

  const categories = [
    'Lifestyle', 'Men Shoes', 'Women Shoes', 'Accessories',
    'Men Clothing', 'Women Bags', 'Men Bags', 'Women Clothing',
    'Girls', 'Boys', 'Global Purchase'
  ];

  return (
    <div className="min-h-screen bg-[#f5f5f5] font-sans relative">

      {/* الهيدر الرئيسي */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto px-4 h-20 flex items-center justify-between gap-4">

          {/* الشعار */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/store')}>
            <div className="w-10 h-10 bg-black text-white flex items-center justify-center rounded font-bold text-xl">P</div>
            <span className="font-bold text-2xl hidden md:block text-gray-800 tracking-wider">PICKPICK</span>
          </div>

          {/* شريط البحث */}
          <div className="flex-1 max-w-3xl flex items-center">
            <div className="flex-1 flex items-center border-2 border-gray-200 rounded-l-full overflow-hidden bg-gray-50">
              <div className="pl-4 text-gray-400"><Search size={18} /></div>
              <input
                type="text"
                placeholder="What are you looking for today?"
                className="w-full px-3 py-2.5 outline-none text-sm bg-transparent"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="bg-white hover:bg-gray-50 text-gray-700 px-6 py-2.5 text-sm font-medium border-y-2 border-r-2 border-gray-200 rounded-r-full border-l-0">
              Search Products
            </button>
          </div>

          {/* الأيقونات (زي الصورة) */}
          <div className="flex items-center gap-6 text-gray-600">
            <button onClick={() => navigate('/store')} className="flex flex-col items-center hover:text-blue-600 transition-colors">
              <svg className="w-6 h-6 mb-1" fill="currentColor" viewBox="0 0 20 20"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path></svg>
              <span className="text-xs">Home</span>
            </button>

            <button onClick={() => setIsLoginOpen(true)} className="flex flex-col items-center hover:text-blue-600 transition-colors">
              <User size={24} className="mb-1" />
              <span className="text-xs">{isLoggedIn ? 'Hi, Ali bilal' : 'Account'}</span>
            </button>

            <button
              onClick={() => isLoggedIn ? navigate('/store/cart') : setIsLoginOpen(true)}
              className="flex flex-col items-center hover:text-blue-600 transition-colors relative"
            >
              <ShoppingCart size={24} className="mb-1" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">{cart.length}</span>
              <span className="text-xs">Cart</span>
            </button>

            <button className="flex flex-col items-center hover:text-blue-600 transition-colors">
              <Globe size={24} className="mb-1" />
              <span className="text-xs">EN</span>
            </button>
          </div>
        </div>
      </header>

      {/* الشريط الأزرق المتحرك */}
      <div className="bg-[#e0f2fe] text-[#0369a1] text-xs py-2 overflow-hidden flex whitespace-nowrap border-b border-blue-200">
        <div className="animate-marquee inline-block">
          One-stop management Store, inventory, orders, promotions, creator partnerships and customer service are all completed in the PICKPICK store. &nbsp;&nbsp;&nbsp;
        </div>
      </div>
      {/* المحتوى */}
      <div className="max-w-[1400px] mx-auto flex gap-6 px-4 py-6">
        <aside className="w-64 flex-shrink-0 hidden md:block">
          <div className="bg-white rounded-lg shadow-sm overflow-hidden sticky top-24 p-4">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2 text-lg"><Menu size={20} /> Categories</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              {categories.map((cat, idx) => (
                <li key={idx} className="px-3 py-2 hover:bg-gray-50 hover:text-blue-600 cursor-pointer transition-colors rounded-md font-medium">
                  {cat}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <main className="flex-1 min-w-0">
          <Outlet />
        </main>
      </div>

      {/* الزر العائم (Assistant) */}
      <button onClick={() => setIsChatOpen(true)} className="fixed bottom-10 right-10 bg-[#1d8cf8] hover:bg-blue-600 text-white flex flex-col items-center justify-center w-16 h-16 rounded-full shadow-lg z-50 transition-transform hover:scale-105">
        <div className="text-2xl mb-1">🎧</div>
        <span className="text-[10px]">Assistant</span>
      </button>

      {/* --- نافذة تسجيل الدخول (Modal) --- */}
      {isLoginOpen && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden relative flex flex-col md:flex-row">

            {/* زر الإغلاق */}
            <button onClick={() => setIsLoginOpen(false)} className="absolute top-4 right-4 bg-gray-100 hover:bg-gray-200 rounded-full p-2 z-10 transition-colors">
              <X size={20} className="text-gray-600" />
            </button>

            {/* الجزء الأيسر (الفورم) */}
            <div className="flex-1 p-8 md:p-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Hello</h2>
              <p className="text-sm text-gray-500 mb-6">Please enter your email address/phone number/nickname to continue</p>

              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsLoggedIn(true); setIsLoginOpen(false); }}>
                <div>
                  <input type="text" placeholder="Please enter your email address/mobile number/nickname" className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-500" />
                </div>
                <div>
                  <input type="password" placeholder="Please enter your password" className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-500" />
                </div>

                <button type="submit" className="w-full bg-[#e11d48] hover:bg-red-700 text-white font-bold py-3 rounded-lg transition-colors">
                  continue
                </button>
              </form>

              <div className="mt-6 flex justify-end">
                <a href="#" className="text-sm font-semibold text-gray-700 hover:text-black flex items-center gap-1">
                  New User Registration <span>&gt;</span>
                </a>
              </div>

              <p className="text-[11px] text-gray-400 mt-8 leading-relaxed">
                By continuing you agree toterms of use, Personal Information Privacy Policy andAccount cancellation/deletion guideofPICKPICK
              </p>
            </div>

            {/* الجزء الأيمن (الروبوت والصورة) */}
            <div className="hidden md:flex flex-1 bg-[#e0f2fe] items-center justify-center p-8 flex-col relative">
              <img src="https://img.freepik.com/free-vector/chatbot-concept-illustration_114360-5470.jpg?w=740" alt="Robot" className="w-48 mb-6 mix-blend-multiply" />
              <h3 className="text-[#0369a1] font-bold text-lg">Shopping at PICKPICK</h3>
              <p className="text-[#0369a1] text-sm">Daily Super Deals</p>
            </div>
          </div>
        </div>
      )}

      <ChatModal isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
}