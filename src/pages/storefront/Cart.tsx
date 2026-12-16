import { useState } from 'react';
import { Trash2, Plus, Minus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';
import ChatModal from './ChatModal';

export default function Cart() {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQty, total, clearCart } = useCart();
  const [isChatOpen, setIsChatOpen] = useState(false);

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-sm p-6 md:p-10 text-center">
        <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">Your Cart is Empty</h1>
        <p className="text-sm md:text-base text-gray-500 mb-6">Looks like you haven't added any products yet.</p>
        <button onClick={() => navigate('/store')} className="bg-violet-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-violet-700 transition-colors">
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-sm p-4 md:p-6">
      <div className="flex justify-between items-center mb-4 md:mb-6">
        <h1 className="text-xl md:text-2xl font-bold text-gray-800">Shopping Cart</h1>
        <button onClick={clearCart} className="text-xs md:text-sm text-red-500 hover:underline">Clear Cart</button>
      </div>

      <div className="space-y-4">
        {cart.map((item) => (
          <div key={item.id} className="flex flex-col md:flex-row md:items-center justify-between border-b border-gray-100 pb-4 gap-3 md:gap-0">
            <div className="flex items-center gap-3 md:gap-4">
              <img src={item.img} alt={item.name} className="w-14 h-14 md:w-20 md:h-20 object-cover rounded" />
              <div>
                <p className="font-medium text-gray-800 text-xs md:text-sm">{item.name}</p>
                <p className="text-[10px] md:text-xs text-gray-500 mt-1">${item.price.toFixed(2)}</p>
              </div>
            </div>
            <div className="flex items-center justify-between md:justify-end gap-3 md:gap-4">
              <div className="flex items-center border rounded-lg overflow-hidden">
                <button onClick={() => updateQty(item.id, item.qty - 1)} className="px-2 py-1 bg-gray-50 hover:bg-gray-200"><Minus size={14} /></button>
                <span className="px-2 md:px-3 py-1 text-xs md:text-sm font-medium">{item.qty}</span>
                <button onClick={() => updateQty(item.id, item.qty + 1)} className="px-2 py-1 bg-gray-50 hover:bg-gray-200"><Plus size={14} /></button>
              </div>
              <span className="font-bold text-[#c2214a] text-sm md:text-base w-20 md:w-24 text-right">${(item.price * item.qty).toFixed(2)}</span>
              <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-600"><Trash2 size={18} /></button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 md:mt-8 flex justify-between items-center border-t border-gray-200 pt-4 md:pt-6">
        <span className="text-base md:text-lg font-bold text-gray-800">Total:</span>
        <span className="text-xl md:text-2xl font-bold text-[#c2214a]">${total.toFixed(2)}</span>
      </div>

      <div className="mt-4 md:mt-6 flex justify-end">
        <button onClick={() => setIsChatOpen(true)} className="w-full md:w-auto bg-violet-600 hover:bg-violet-700 text-white font-bold py-2.5 md:py-3 px-6 md:px-8 rounded-lg transition-colors">
          Proceed to Checkout
        </button>
      </div>

      <ChatModal isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
}