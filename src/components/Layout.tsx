import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

export default function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100 font-sans overflow-hidden">
      {/* القائمة الجانبية للموبايل والكمبيوتر */}
      <div className={(isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full') + ' fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 md:relative md:translate-x-0'}>
        <Sidebar closeMobileMenu={() => setIsMobileMenuOpen(false)} />
      </div>

      {/* خلفية سوداء شفافة لما تفتح القائمة على الموبايل */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}

      {/* المحتوى الرئيسي */}
      <div className="flex-1 flex flex-col overflow-hidden w-full">
        <Header toggleMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-2 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}