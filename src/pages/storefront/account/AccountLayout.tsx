import { useState } from 'react';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import { User, Wallet, ShoppingBag, FileText, CreditCard, ArrowDownCircle, Briefcase, MapPin, MessageSquare, MessagesSquare, Store, Package, ClipboardList, Menu, X } from 'lucide-react';

export default function AccountLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { name: 'My Account', path: '/store/account', icon: <User size={18} /> },
    { name: 'Current Balance', path: '/store/account/balance', icon: <Wallet size={18} /> },
    { name: 'My Orders', path: '/store/account/orders', icon: <ShoppingBag size={18} /> },
    { name: 'Billing records', path: '/store/account/billing', icon: <FileText size={18} /> },
    { name: 'Recharge Record', path: '/store/account/recharge', icon: <CreditCard size={18} /> },
    { name: 'Withdrawal Record', path: '/store/account/withdraw', icon: <ArrowDownCircle size={18} /> },
    { name: 'Wallet Management', path: '/store/account/wallet', icon: <Briefcase size={18} /> },
    { name: 'Delivery address management', path: '/store/account/address', icon: <MapPin size={18} /> },
    { name: 'Internal Message', path: '/store/account/messages', icon: <MessageSquare size={18} /> },
    { name: 'My Consultations', path: '/store/account/consultations', icon: <MessagesSquare size={18} /> },
    { name: 'Wholesale Management', path: '/store/account/wholesale', icon: <Store size={18} /> },
    { name: 'Shop Details', path: '/store/account/shop', icon: <Store size={18} /> },
    { name: 'Product Management', path: '/store/account/products', icon: <Package size={18} /> },
    { name: 'Store Orders', path: '/store/account/store-orders', icon: <ClipboardList size={18} />, badge: 3 },
  ];

  return (
    <div className="flex flex-col md:flex-row gap-6">
      
      {/* زر التلت خطوط للموبايل */}
      <button 
        onClick={() => setIsMobileMenuOpen(true)} 
        className="md:hidden flex items-center gap-2 bg-white px-4 py-3 rounded-xl shadow-sm text-gray-700 w-full"
      >
        <Menu size={20} /> Account Menu
      </button>

      {/* القائمة الجانبية (Desktop) */}
      <aside className="w-full md:w-64 flex-shrink-0 hidden md:block">
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-4 flex flex-col items-center border-b border-gray-100">
            <img 
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=100&auto=format&fit=crop" 
              alt="Ali Bilal" 
              className="w-16 h-16 rounded-full object-cover mb-2"
            />
            <span className="font-bold text-gray-800">Ali Bilal</span>
          </div>
          <ul className="text-sm text-gray-600 py-2">
            {menuItems.map((item, idx) => {
              const isActive = location.pathname === item.path;
              return (
                <li
                  key={idx}
                  onClick={() => navigate(item.path)}
                  className={"px-4 py-2.5 flex items-center gap-3 cursor-pointer transition-colors " + (isActive ? 'bg-violet-50 text-violet-600 font-semibold border-r-2 border-violet-600' : 'hover:bg-gray-50')}
                >
                  {item.icon}
                  <span className="flex-1">{item.name}</span>
                  {item.badge && (
                    <span className="bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                      {item.badge}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </aside>

      {/* القائمة الجانبية (Mobile Drawer) */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[100] md:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsMobileMenuOpen(false)}></div>
          <div className="absolute left-0 top-0 bottom-0 w-64 bg-white shadow-xl p-4 overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <span className="font-bold text-lg text-gray-800">Account</span>
              <button onClick={() => setIsMobileMenuOpen(false)}><X size={24} /></button>
            </div>
            <ul className="space-y-1">
              {menuItems.map((item, idx) => {
                const isActive = location.pathname === item.path;
                return (
                  <li
                    key={idx}
                    onClick={() => { navigate(item.path); setIsMobileMenuOpen(false); }}
                    className={"px-3 py-2.5 flex items-center gap-3 cursor-pointer rounded-md transition-colors " + (isActive ? 'bg-violet-50 text-violet-600 font-semibold' : 'hover:bg-gray-50')}
                  >
                    {item.icon}
                    <span className="flex-1 text-sm">{item.name}</span>
                    {item.badge && (
                      <span className="bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                        {item.badge}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}

      {/* المحتوى */}
      <main className="flex-1 min-w-0">
        <Outlet />
      </main>
    </div>
  );
}