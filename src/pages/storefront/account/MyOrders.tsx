import { useState } from 'react';
import { motion } from 'framer-motion';

export default function MyOrders() {
  const [activeTab, setActiveTab] = useState('Payment to be made');

  const tabs = [
    'Payment to be made',
    'Waiting for delivery',
    'Waiting for receipt',
    'Completed',
    'Refund/After-sales'
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-4 md:p-6">
      <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 md:mb-6">My Orders</h1>

      {/* التبويبات (تنسحب عالموبايل) */}
      <div className="flex w-full gap-1 border-b border-gray-200 mb-6 text-xs md:text-sm overflow-x-auto whitespace-nowrap hide-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={"relative flex-1 min-w-[130px] md:min-w-0 px-3 py-3 text-center transition-colors " + (activeTab === tab ? 'text-violet-600 font-semibold' : 'text-gray-500 hover:text-gray-800')}
          >
            {tab}
            {activeTab === tab && (
              <motion.div
                layoutId="activeTabIndicator"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-violet-600"
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* المحتوى */}
      <div className="flex flex-col items-center justify-center py-12 md:py-16 text-gray-500">
        <div className="w-16 h-16 md:w-20 md:h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <span className="text-2xl md:text-3xl">📦</span>
        </div>
        <p className="text-xs md:text-sm">No data yet</p>
      </div>
    </div>
  );
}