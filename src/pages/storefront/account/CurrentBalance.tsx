export default function CurrentBalance() {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">My Balance</h1>

      <div className="flex flex-col md:flex-row gap-12 mb-6">
        <div>
          <p className="text-sm text-gray-500 mb-1">Account Balance</p>
          <p className="text-2xl font-bold text-gray-800">63880.04</p>
        </div>
        <div>
          <p className="text-sm text-gray-500 mb-1">Available balance</p>
          <p className="text-2xl font-bold text-gray-800">63880.04</p>
        </div>
      </div>

      <div className="flex gap-2">
        <button className="bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium py-1.5 px-4 rounded transition-colors">
          top up
        </button>
        <button className="border border-violet-600 text-violet-600 hover:bg-violet-50 text-sm font-medium py-1.5 px-4 rounded transition-colors">
          Withdrawal
        </button>
      </div>
    </div>
  );
}