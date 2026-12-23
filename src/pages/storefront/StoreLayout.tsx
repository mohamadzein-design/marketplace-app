import { useState } from 'react';
import { Search, ShoppingCart, User, Globe, Menu, X } from 'lucide-react';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import { useCart } from './CartContext';
import ChatModal from './ChatModal';

export default function StoreLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { cart, isLoggedIn, setIsLoggedIn, isLoginOpen, setIsLoginOpen } = useCart();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isAccountPage = location.pathname.startsWith('/store/account');

  const categories = [
    'Lifestyle', 'Men Shoes', 'Women Shoes', 'Accessories', 
    'Men Clothing', 'Women Bags', 'Men Bags', 'Women Clothing', 
    'Girls', 'Boys', 'Global Purchase'
  ];

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate('/store?search=' + encodeURIComponent(searchQuery));
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] font-sans relative">
      
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto px-3 md:px-4 h-16 md:h-20 flex items-center justify-between gap-2 md:gap-4">
          
          <div className="flex items-center gap-2">
            <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden text-gray-700 hover:text-violet-600">
              <Menu size={24} />
            </button>
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/store')}>
               <div className="w-8 h-8 md:w-10 md:h-10 bg-black text-white flex items-center justify-center rounded font-bold text-lg md:text-xl">P</div>
               <span className="font-bold text-lg md:text-2xl hidden sm:block text-gray-800 tracking-wider">PICKPICK</span>
            </div>
          </div>

          <div className="flex-1 max-w-3xl hidden md:flex items-center">
            <div className="flex-1 flex items-center border-2 border-gray-200 rounded-l-full overflow-hidden bg-gray-50">
              <div className="pl-4 text-gray-400"><Search size={18} /></div>
              <input 
                type="text" 
                placeholder="What are you looking for today?" 
                className="w-full px-3 py-2.5 outline-none text-sm bg-transparent"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleSearch(); }}
              />
            </div>
            <button onClick={handleSearch} className="bg-white hover:bg-gray-50 text-gray-700 px-6 py-2.5 text-sm font-medium border-y-2 border-r-2 border-gray-200 rounded-r-full border-l-0">
              Search Products
            </button>
          </div>

          <div className="flex items-center gap-3 md:gap-6 text-gray-600">
            <button onClick={() => navigate('/store')} className="flex flex-col items-center hover:text-violet-600 transition-colors">
              <svg className="w-5 h-5 md:w-6 md:h-6 mb-0.5 md:mb-1" fill="currentColor" viewBox="0 0 20 20"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path></svg>
              <span className="text-[10px] md:text-xs hidden sm:block">Home</span>
            </button>
            
            <button onClick={() => isLoggedIn ? navigate('/store/account') : setIsLoginOpen(true)} className="flex flex-col items-center hover:text-violet-600 transition-colors">
              <User size={20} className="md:w-6 md:h-6 mb-0.5 md:mb-1" />
              <span className="text-[10px] md:text-xs hidden sm:block">{isLoggedIn ? 'Hi, User' : 'Account'}</span>
            </button>
            
            <button onClick={() => isLoggedIn ? navigate('/store/cart') : setIsLoginOpen(true)} className="flex flex-col items-center hover:text-violet-600 transition-colors relative">
              <ShoppingCart size={20} className="md:w-6 md:h-6 mb-0.5 md:mb-1" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[8px] md:text-[10px] w-4 h-4 rounded-full flex items-center justify-center">{cart.length}</span>
              <span className="text-[10px] md:text-xs hidden sm:block">Cart</span>
            </button>

            <button onClick={() => navigate('/languages')} className="flex flex-col items-center hover:text-violet-600 transition-colors">
              <Globe size={20} className="md:w-6 md:h-6 mb-0.5 md:mb-1" />
              <span className="text-[10px] md:text-xs hidden sm:block">EN</span>
            </button>
          </div>
        </div>

        <div className="md:hidden px-3 pb-3">
            <div className="flex items-center border border-gray-200 rounded-full overflow-hidden bg-gray-50">
              <div className="pl-3 text-gray-400"><Search size={16} /></div>
              <input 
                type="text" 
                placeholder="Search..." 
                className="w-full px-2 py-2 outline-none text-sm bg-transparent"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleSearch(); }}
              />
            </div>
        </div>
      </header>

      {/* الشريط المتحرك (مخفي بصفحات الحساب) */}
      {!isAccountPage && (
        <div className="bg-violet-50 text-violet-700 text-[10px] md:text-xs py-1.5 md:py-2 overflow-hidden flex whitespace-nowrap border-b border-violet-200">
          <div className="animate-marquee inline-block">
            One-stop management Store, inventory, orders, promotions, creator partnerships and customer service are all completed in the PICKPICK store. &nbsp;&nbsp;&nbsp;
          </div>
        </div>
      )}

      <div className="max-w-[1400px] mx-auto flex gap-6 px-3 md:px-4 py-4 md:py-6">
        
        {/* القائمة الجانبية للمتجر (مخفية بصفحات الحساب) */}
        {!isAccountPage && (
          <aside className="w-64 flex-shrink-0 hidden md:block">
            <div className="bg-white rounded-lg shadow-sm overflow-hidden sticky top-24 p-4">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2 text-lg"><Menu size={20} /> Categories</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                {categories.map((cat, idx) => (
                  <li key={idx} onClick={() => navigate('/store?category=' + encodeURIComponent(cat))} className="px-3 py-2 hover:bg-violet-50 hover:text-violet-600 cursor-pointer transition-colors rounded-md font-medium">
                    {cat}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        )}

        <main className="flex-1 min-w-0">
          <Outlet />
        </main>
      </div>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[100] md:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsMobileMenuOpen(false)}></div>
          <div className="absolute left-0 top-0 bottom-0 w-64 bg-white shadow-xl p-4 overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <span className="font-bold text-lg text-gray-800">Categories</span>
              <button onClick={() => setIsMobileMenuOpen(false)}><X size={24} /></button>
            </div>
            <ul className="space-y-1">
              {categories.map((cat, idx) => (
                <li key={idx} onClick={() => { navigate('/store?category=' + encodeURIComponent(cat)); setIsMobileMenuOpen(false); }} className="px-3 py-2 hover:bg-violet-50 hover:text-violet-600 cursor-pointer rounded-md font-medium">
                  {cat}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <button onClick={() => setIsChatOpen(true)} className="fixed bottom-6 right-6 md:bottom-10 md:right-10 bg-violet-600 hover:bg-violet-700 text-white flex flex-col items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full shadow-lg z-50 transition-transform hover:scale-105">
        <div className="text-xl md:text-2xl mb-0.5">🎧</div>
        <span className="text-[8px] md:text-[10px]">Assistant</span>
      </button>

      {isLoginOpen && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden relative flex flex-col md:flex-row max-h-[90vh] overflow-y-auto">
            <button onClick={() => setIsLoginOpen(false)} className="absolute top-3 right-3 md:top-4 md:right-4 bg-gray-100 hover:bg-gray-200 rounded-full p-2 z-10">
              <X size={20} className="text-gray-600" />
            </button>

            <div className="flex-1 p-6 md:p-12">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">Hello</h2>
              <p className="text-xs md:text-sm text-gray-500 mb-6">Please enter your email address/phone number/nickname to continue</p>
              
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsLoggedIn(true); setIsLoginOpen(false); }}>
                <div>
                  <input type="text" placeholder="Please enter your email address/mobile number/nickname" className="w-full border border-gray-300 rounded-lg px-4 py-2.5 md:py-3 text-sm outline-none focus:border-violet-500" />
                </div>
                <div>
                  <input type="password" placeholder="Please enter your password" className="w-full border border-gray-300 rounded-lg px-4 py-2.5 md:py-3 text-sm outline-none focus:border-violet-500" />
                </div>
                <button type="submit" className="w-full bg-violet-600 hover:bg-violet-700 text-white font-bold py-2.5 md:py-3 rounded-lg transition-colors">
                  continue
                </button>
              </form>

              <div className="mt-4 md:mt-6 flex justify-end">
                <a href="#" className="text-xs md:text-sm font-semibold text-gray-700 hover:text-black flex items-center gap-1">
                  New User Registration <span>&gt;</span>
                </a>
              </div>

              <p className="text-[10px] md:text-[11px] text-gray-400 mt-6 md:mt-8 leading-relaxed">
                By continuing you agree toterms of use, Personal Information Privacy Policy andAccount cancellation/deletion guideofPICKPICK
              </p>
            </div>

            <div className="hidden md:flex flex-1 bg-violet-50 items-center justify-center p-8 flex-col relative">
              <img src="https://img.freepik.com/free-vector/chatbot-concept-illustration_114360-5470.jpg?w=740" alt="Robot" className="w-40 md:w-48 mb-6 mix-blend-multiply" />
              <h3 className="text-violet-700 font-bold text-lg">Shopping at PICKPICK</h3>
              <p className="text-violet-600 text-sm">Daily Super Deals</p>
            </div>
          </div>
        </div>
      )}

      <ChatModal isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
}