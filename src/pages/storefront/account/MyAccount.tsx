import { useNavigate } from 'react-router-dom';
import { useCart } from '../CartContext';

export default function MyAccount() {
  const navigate = useNavigate();
  const { setIsLoggedIn } = useCart();

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">My Account</h1>

      <div className="space-y-4 border-b border-gray-100 pb-4 text-sm">
        <div className="flex justify-between items-center py-2 border-b border-gray-50">
          <span className="text-gray-600">ID</span>
          <span className="font-medium text-gray-800">90610</span>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-gray-50">
          <span className="text-gray-600">Nick name</span>
          <span className="font-medium text-gray-800">Ali Bilal</span>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-gray-50">
          <span className="text-gray-600">avatar</span>
          <img 
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=100&auto=format&fit=crop" 
            alt="Avatar" 
            className="w-8 h-8 rounded-full object-cover"
          />
        </div>
        <div className="flex justify-between items-center py-2 border-b border-gray-50">
          <span className="text-gray-600">Mail</span>
          <span className="font-medium text-gray-800">dsee****.com</span>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-gray-50">
          <span className="text-gray-600">Login Password **</span>
          <button className="text-violet-600 hover:underline">Go to Settings</button>
        </div>
        <div className="flex justify-between items-center py-2">
          <span className="text-gray-600">Payment password Not set</span>
          <button className="text-violet-600 hover:underline">Go to Settings</button>
        </div>
      </div>

      <div className="mt-6">
        <button 
          onClick={() => { setIsLoggedIn(false); navigate('/store'); }} 
          className="w-full border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium py-2.5 rounded-lg transition-colors"
        >
          Log out
        </button>
      </div>
    </div>
  );
}