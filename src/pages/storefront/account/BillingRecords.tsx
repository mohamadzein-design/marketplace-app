export default function BillingRecords() {
  const records = [
    { id: '2026120686899963235597', time: '2026-12-12 01:53:59', type: 'Receipt increases balance', amount: '+154.17' },
    { id: '2026120686899963235597', time: '2026-12-12 01:53:59', type: 'Selling goods for profit', amount: '+38.54' },
    { id: '2026120623307264545555', time: '2026-12-12 01:53:57', type: 'Receipt increases balance', amount: '+792.81' },
    { id: '2026120623307264545555', time: '2026-12-12 01:53:57', type: 'Selling goods for profit', amount: '+198.20' },
    { id: '2026120617615730515656', time: '2026-12-12 01:53:56', type: 'Selling goods for profit', amount: '+94.00' },
    { id: '2026120617615730515656', time: '2026-12-12 01:53:56', type: 'Receipt increases balance', amount: '+120.00' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Billing records</h1>

      <div className="space-y-4">
        {records.map((rec, idx) => (
          <div key={idx} className="flex justify-between items-start border-b border-gray-100 pb-4">
            <div>
              <p className="text-sm text-gray-700">ID: {rec.id}</p>
              <p className="text-xs text-gray-500">Time: {rec.time}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">{rec.type}</p>
              <p className="text-sm font-bold text-green-600">{rec.amount}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-end items-center gap-2 mt-6 text-sm">
        <button className="text-gray-400" disabled>Previous page</button>
        <button className="bg-violet-600 text-white w-8 h-8 rounded">1</button>
        <button className="text-gray-600 hover:text-violet-600">2</button>
        <button className="text-gray-600 hover:text-violet-600">3</button>
        <button className="text-gray-600 hover:text-violet-600">4</button>
        <button className="text-gray-600 hover:text-violet-600">5</button>
        <span className="text-gray-400">...</span>
        <button className="text-gray-600 hover:text-violet-600">43</button>
        <button className="text-violet-600 font-medium">Next Page</button>
      </div>
    </div>
  );
}