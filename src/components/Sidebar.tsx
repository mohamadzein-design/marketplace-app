import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Sidebar() {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(true);
  const [isOrderMenuOpen, setIsOrderMenuOpen] = useState(true);

  return (
    <div className={'bg-[#1e1e2d] text-gray-300 h-screen flex flex-col transition-all duration-300 ' + (isOpen ? 'w-64' : 'w-20')}>
      {/* Logo and Toggle */}
      <div className="flex items-center justify-between p-4 border-b border-gray-700">
        {isOpen && <h1 className="text-xl font-bold text-white tracking-wider">PICKPICK</h1>}
        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-400 hover:text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
        </button>
      </div>

      {/* User Info */}
      <div className="p-4 border-b border-gray-700 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center text-white font-bold">U</div>
        {isOpen && (
          <div>
            <p className="text-sm text-white">{t('placeOrder')}</p>
            <p className="text-xs text-green-400 flex items-center gap-1">
              <span className="w-2 h-2 bg-green-400 rounded-full"></span> {t('online')}
            </p>
          </div>
        )}
      </div>

      {/* Search Menu */}
      {isOpen && (
        <div className="p-4">
          <input 
            type="text" 
            placeholder={t('searchMenu')} 
            className="w-full bg-[#2b2b3c] text-sm text-gray-300 rounded px-3 py-2 outline-none border border-transparent focus:border-blue-500"
          />
        </div>
      )}

      {/* Navigation Menu */}
      <nav className="flex-1 overflow-y-auto mt-2">
        
        {/* القائمة المنسدلة (إدارة الطلبات) */}
        <div 
          onClick={() => setIsOrderMenuOpen(!isOrderMenuOpen)} 
          className="flex items-center justify-between px-4 py-3 hover:bg-[#2b2b3c] cursor-pointer transition-colors"
        >
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg>
            {isOpen && <span className="text-sm font-medium text-white">{t('orders')}</span>}
          </div>
          {isOpen && (
            <svg className={'w-4 h-4 transition-transform ' + (isOrderMenuOpen ? 'rotate-180' : '')} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
          )}
        </div>

        {/* الروابط الفرعية */}
        <div className={'transition-all duration-300 overflow-hidden ' + (isOrderMenuOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0')}>
          <Link 
            to="/orders" 
            className={'flex items-center px-4 py-3 pl-12 text-sm hover:text-white transition-colors ' + (location.pathname === '/orders' ? 'bg-blue-600 text-white border-l-4 border-blue-400' : 'text-gray-400 hover:bg-[#2b2b3c]')}
          >
            {isOpen && <span>{t('orderList')}</span>}
          </Link>

          <Link 
            to="/auto-orders" 
            className={'flex items-center px-4 py-3 pl-12 text-sm hover:text-white transition-colors ' + (location.pathname === '/auto-orders' ? 'bg-blue-600 text-white border-l-4 border-blue-400' : 'text-gray-400 hover:bg-[#2b2b3c]')}
          >
            {isOpen && <span>{t('autoOrderList')}</span>}
          </Link>
        </div>
        {/* زر تسجيل الخروج */}
<div 
  onClick={() => navigate('/login')} 
  className="flex items-center px-4 py-3 mt-4 text-red-400 hover:text-red-300 hover:bg-[#2b2b3c] cursor-pointer transition-colors border-t border-gray-700"
>
  <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
  {isOpen && <span className="text-sm font-medium">Logout</span>}
</div>

      </nav>
    </div>
  );
}