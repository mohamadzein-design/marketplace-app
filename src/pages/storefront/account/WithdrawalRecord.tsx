import { useState } from 'react';
import { motion } from 'framer-motion';

export default function WithdrawalRecord() {
  const [activeTab, setActiveTab] = useState('Pending');
  const tabs = ['Pending', 'Passed', 'Rejected'];

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Withdrawal Record</h1>

      <div className="flex w-full border-b border-gray-200 mb-6 text-sm">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={"relative flex-1 px-2 py-3 text-center transition-colors " + (activeTab === tab ? 'text-violet-600 font-semibold' : 'text-gray-500 hover:text-gray-800')}
          >
            {tab}
            {activeTab === tab && (
              <motion.div layoutId="withdrawTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-violet-600" transition={{ type: 'spring', stiffness: 500, damping: 30 }} />
            )}
          </button>
        ))}
      </div>

      <div className="flex flex-col items-center justify-center py-16 text-gray-500">
        <p className="text-sm">No data yet</p>
      </div>
    </div>
  );
}