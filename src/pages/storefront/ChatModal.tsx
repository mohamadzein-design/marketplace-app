import { X } from 'lucide-react';

interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ChatModal({ isOpen, onClose }: ChatModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        
        {/* الهيدر */}
        <div className="bg-[#1d8cf8] text-white p-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">🎧</div>
            <span className="font-bold">Customer Service</span>
          </div>
          <button onClick={onClose} className="text-white hover:text-gray-200">
            <X size={20} />
          </button>
        </div>

        {/* الرسائل */}
        <div className="p-4 h-64 overflow-y-auto bg-gray-50 space-y-3">
          <div className="bg-white p-3 rounded-lg shadow-sm text-sm text-gray-700 max-w-[80%]">
            Hello! How can we help you with your order today?
          </div>
          <div className="bg-[#1d8cf8] text-white p-3 rounded-lg shadow-sm text-sm max-w-[80%] ml-auto">
            I want to proceed with my order.
          </div>
          <div className="bg-white p-3 rounded-lg shadow-sm text-sm text-gray-700 max-w-[80%]">
            Great! Please share your payment method preference.
          </div>
        </div>

        {/* الإدخال */}
        <div className="p-3 border-t border-gray-200 bg-white flex gap-2">
          <input type="text" placeholder="Type a message..." className="flex-1 border border-gray-300 rounded-full px-4 py-2 text-sm outline-none" />
          <button className="bg-[#1d8cf8] text-white px-4 py-2 rounded-full text-sm font-bold">Send</button>
        </div>

      </div>
    </div>
  );
}