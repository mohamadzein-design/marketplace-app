import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Sidebar({ closeMobileMenu }: { closeMobileMenu: () => void }) {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const [isOrderMenuOpen, setIsOrderMenuOpen] = useState(true);

  return (
    <div className="bg-[#1e1e2d] text-gray-300 h-screen w-64 flex flex-col">
      {/* إخفاء اللوجو من السايدبار في الموبايل لأنه موجود بالهيدر */}
      <div className="hidden md:flex items-center justify-between p-4 border-b border-gray-700">
        <h1 className="text-xl font-bold text-white tracking-wider">PICKPICK</h1>
      </div>

      <div className="p-4 border-b border-gray-700 flex items-center gap-3 mt-4 md:mt-0">
        <div className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center text-white font-bold">U</div>
        <div>
          <p className="text-sm text-white">{t('placeOrder')}</p>
          <p className="text-xs text-green-400 flex items-center gap-1">
            <span className="w-2 h-2 bg-green-400 rounded-full"></span> {t('online')}
          </p>
        </div>
      </div>

      <div className="p-4">
        <input type="text" placeholder={t('searchMenu')} className="w-full bg-[#2b2b3c] text-sm text-gray-300 rounded px-3 py-2 outline-none border border-transparent focus:border-blue-500" />
      </div>

      <nav className="flex-1 overflow-y-auto mt-2">
        <div onClick={() => setIsOrderMenuOpen(!isOrderMenuOpen)} className="flex items-center justify-between px-4 py-3 hover:bg-[#2b2b3c] cursor-pointer">
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg>
            <span className="text-sm font-medium text-white">{t('orders')}</span>
          </div>
          <svg className={'w-4 h-4 transition-transform ' + (isOrderMenuOpen ? 'rotate-180' : '')} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
        </div>

        <div className={'transition-all duration-300 overflow-hidden ' + (isOrderMenuOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0')}>
          <Link to="/orders" onClick={closeMobileMenu} className={'flex items-center px-4 py-3 pl-12 text-sm transition-colors ' + (location.pathname === '/orders' ? 'bg-blue-600 text-white border-l-4 border-blue-400' : 'text-gray-400 hover:bg-[#2b2b3c]')}>
            <span>{t('orderList')}</span>
          </Link>
          <Link to="/auto-orders" onClick={closeMobileMenu} className={'flex items-center px-4 py-3 pl-12 text-sm transition-colors ' + (location.pathname === '/auto-orders' ? 'bg-blue-600 text-white border-l-4 border-blue-400' : 'text-gray-400 hover:bg-[#2b2b3c]')}>
            <span>{t('autoOrderList')}</span>
          </Link>
        </div>

        <div onClick={() => navigate('/login')} className="flex items-center px-4 py-3 mt-4 text-red-400 hover:bg-[#2b2b3c] cursor-pointer border-t border-gray-700">
          <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
          <span className="text-sm font-medium">Logout</span>
        </div>
      </nav>
    </div>
  );
}