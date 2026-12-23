export default function WalletManagement() {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Wallet Management</h1>

      <div className="flex flex-col items-center justify-center py-16 text-gray-500">
        <p className="text-sm">No data yet</p>
      </div>

      <button className="w-full bg-[#1d8cf8] hover:bg-blue-600 text-white font-medium py-2.5 rounded-lg transition-colors">
        Add a wallet
      </button>
    </div>
  );
}