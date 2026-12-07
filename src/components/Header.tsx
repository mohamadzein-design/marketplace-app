import {type ChangeEvent } from 'react';
import { useTranslation } from 'react-i18next';

interface HeaderProps {
  toggleMenu: () => void;
}

export default function Header({ toggleMenu }: HeaderProps) {
  const { t, i18n } = useTranslation();

  const changeLanguage = (e: ChangeEvent<HTMLSelectElement>) => {
    i18n.changeLanguage(e.target.value);
  };

  return (
    <>
      {/* هيدر الموبايل */}
      <header className="md:hidden bg-[#1e1e2d] text-white h-14 flex items-center justify-between px-4">
        <button onClick={toggleMenu} className="text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
        </button>
        <h1 className="text-lg font-bold tracking-wider">PICKPICK</h1>
        <div className="w-6 h-6 bg-gray-500 rounded-full"></div>
      </header>

      {/* هيدر الكمبيوتر */}
      <header className="hidden md:flex bg-white h-16 shadow-sm items-center justify-between px-6 border-b border-gray-200">
        <div className="flex items-center gap-6 text-sm font-medium text-gray-700">
          <button className="flex items-center gap-1 hover:text-blue-600">
             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
             {t('home')}
          </button>
          <button className="flex items-center gap-1 hover:text-blue-600">
             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
             {t('clearCache')}
          </button>
        </div>
        <div className="flex items-center gap-4">
          <select onChange={changeLanguage} value={i18n.language} className="border border-gray-300 rounded px-2 py-1 text-sm bg-white">
            <option value="en">English</option>
            <option value="tr">Türkçe</option>
            <option value="es">Español</option>
            <option value="pt">Português</option>
            <option value="de">Deutsch</option>
            <option value="zh">中文</option>
          </select>
          <button className="text-sm font-medium text-gray-700 hover:text-blue-600">{t('placeOrder')}</button>
        </div>
      </header>
    </>
  );
}