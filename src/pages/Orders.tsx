import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Modal from '../components/Modal';

const mockOrders = [
  { id: '202611282043742452652', merchantId: '5251', merchantName: 'Fashion ista', note: 'urgent', customerName: '庄淑世', customerId: '90711', status: 'pending', statusCode: 0, price: '411.75', profit: '82.35', cost: '329.40', points: '0.00', createTime: '2026-11-27 19:28:55', isVirtual: false },
  { id: '202611283011283258254', merchantId: '4688', merchantName: 'The Luxe Gallery', note: '', customerName: '潘达', customerId: '89964', status: 'pending', statusCode: 0, price: '1037.50', profit: '207.50', cost: '830.00', points: '0.00', createTime: '2026-11-27 19:27:16', isVirtual: false },
  { id: '2026112827072274475250', merchantId: '5315', merchantName: 'Gaviliafemardbeauty', note: 'gift', customerName: '颜才珍', customerId: '90792', status: 'shipped', statusCode: 1, price: '10356.40', profit: '2071.20', cost: '8285.20', points: '0.00', createTime: '2026-11-27 19:25:56', isVirtual: false },
  { id: '2026112836839740385049', merchantId: '4198', merchantName: 'Left Bank Menswear', note: '', customerName: '卓宛融', customerId: '89346', status: 'pending', statusCode: 0, price: '312.83', profit: '62.57', cost: '250.26', points: '0.00', createTime: '2026-11-27 19:25:22', isVirtual: false },
  { id: '2026112892423057465697', merchantId: '4688', merchantName: 'The Luxe Gallery', note: '', customerName: '王伟英', customerId: '89964', status: 'shipped', statusCode: 2, price: '900.44', profit: '180.09', cost: '720.35', points: '0.00', createTime: '2026-11-27 19:25:12', isVirtual: false },
  { id: '2026112883273173449752', merchantId: '5342', merchantName: 'ARKET', note: '', customerName: '萧薇璐', customerId: '90830', status: 'pending', statusCode: 0, price: '593.75', profit: '118.75', cost: '475.00', points: '0.00', createTime: '2026-11-27 19:24:26', isVirtual: false },
  { id: '2026112865502108515350', merchantId: '4688', merchantName: 'The Luxe Gallery', note: 'box', customerName: '谢林平', customerId: '89964', status: 'shipped', statusCode: 2, price: '631.25', profit: '126.25', cost: '505.00', points: '0.00', createTime: '2026-11-27 19:23:49', isVirtual: false },
  { id: '2026112814781390455348', merchantId: '4688', merchantName: 'The Luxe Gallery', note: '', customerName: '游春霞', customerId: '89964', status: 'shipped', statusCode: 4, price: '1637.08', profit: '327.42', cost: '1309.66', points: '0.00', createTime: '2026-11-27 19:23:49', isVirtual: false },
  { id: '2026112810009287511015', merchantId: '5255', merchantName: 'Nexford', note: '', customerName: '董素芬', customerId: '90716', status: 'pending', statusCode: 0, price: '1993.75', profit: '398.75', cost: '1595.00', points: '0.00', createTime: '2026-11-27 19:22:22', isVirtual: true },
  { id: '2026112860437906435148', merchantId: '5297', merchantName: 'VALMCRA', note: '', customerName: '高静佳', customerId: '90772', status: 'pending', statusCode: 0, price: '537.50', profit: '107.50', cost: '430.00', points: '0.00', createTime: '2026-11-27 19:21:39', isVirtual: false },
];

export default function Orders() {
  const { t } = useTranslation();
  
  const [showSearch, setShowSearch] = useState(false);
  const [showColumns, setShowColumns] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [isListView, setIsListView] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('All');

  const statusTabs = ['All', 'Status -2', 'Status -1', 'Status 0', 'Status 1', 'Status 2', 'Status 3', 'Status 4'];

  const [visibleCols, setVisibleCols] = useState({
    id: true, merchantId: true, merchant: true, note: true, customer: true, customerId: true, status: true, price: true, profit: true, cost: true, points: true, createTime: true, isVirtual: true
  });

  const toggleColumn = (col: keyof typeof visibleCols) => {
    setVisibleCols(prev => ({ ...prev, [col]: !prev[col] }));
  };
  const openDetails = (order: any) => {
    setSelectedOrder(order);
    setIsModalOpen(true);
  };

  const filteredOrders = mockOrders.filter(order => {
    if (activeTab === 'All') return true;
    const statusNum = parseInt(activeTab.replace('Status ', ''));
    return order.statusCode === statusNum;
  });

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 relative">
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={t('table.details')}>
        {selectedOrder && (
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 p-3 rounded border"><p className="text-xs text-gray-500">{t('table.orderId')}</p><p>{selectedOrder.id}</p></div>
            <div className="bg-gray-50 p-3 rounded border"><p className="text-xs text-gray-500">{t('table.status')}</p><p>{selectedOrder.status}</p></div>
          </div>
        )}
      </Modal>

      <div className="flex overflow-x-auto border-b border-gray-200 text-sm whitespace-nowrap">
        {statusTabs.map((tab) => (
          <button key={tab} onClick={() => setActiveTab(tab)} className={"px-4 md:px-6 py-3 " + (activeTab === tab ? "border-b-2 border-blue-600 text-blue-600 font-medium" : "text-gray-500 hover:text-gray-800")}>
            {tab}
          </button>
        ))}
      </div>

      <div className="p-3 md:p-4">
        {showSearch && (
          <div className="bg-gray-50 p-4 mb-4 rounded border shadow-sm">
             <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
               <input type="text" placeholder={t('table.orderId')} className="border p-2 rounded text-sm w-full" />
               <input type="text" placeholder={t('table.merchant')} className="border p-2 rounded text-sm w-full" />
               <input type="text" placeholder={t('table.customer')} className="border p-2 rounded text-sm w-full" />
               <input type="text" placeholder={t('table.status')} className="border p-2 rounded text-sm w-full" />
             </div>
             <div className="flex justify-end gap-2"><button className="bg-teal-500 text-white px-4 py-2 rounded text-sm">{t('table.submit')}</button></div>
          </div>
        )}

        <div className="flex justify-between items-center mb-4 overflow-x-auto whitespace-nowrap pb-2">
          <div className="flex gap-2">
            <button className="bg-[#1e1e2d] text-white p-2 rounded"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg></button>
            <button className="bg-gray-100 border border-gray-300 text-gray-700 px-3 md:px-4 py-2 rounded text-sm flex items-center gap-2 hover:bg-gray-200">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
              <span className="hidden md:inline">{t('table.oneClickShip')}</span>
            </button>
          </div>
          
          <div className="flex gap-1 md:gap-2 border border-gray-300 rounded p-1 bg-gray-50 text-gray-600 relative z-[100]">
            <button onClick={() => setIsListView(!isListView)} className={"p-1 rounded " + (isListView ? "bg-blue-100 text-blue-600" : "hover:bg-gray-200")}><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"></path></svg></button>
            
            <button onClick={() => { setShowColumns(!showColumns); setShowExport(false); }} className="p-1 hover:bg-gray-200 rounded"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 0122v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg></button>
            
            {/* القائمة المنسدلة - تطلع لتحت مع z-index عالي */}
            {showColumns && (
              <div className="absolute top-full mt-1 right-0 bg-white border border-gray-200 shadow-xl rounded p-3 w-52 z-[100] flex flex-col gap-2 max-h-60 overflow-y-auto">
                {Object.keys(visibleCols).map((col) => (
                  <label key={col} className="flex items-center gap-2 text-sm capitalize cursor-pointer">
                    <input type="checkbox" checked={visibleCols[col as keyof typeof visibleCols]} onChange={() => toggleColumn(col as keyof typeof visibleCols)} className="rounded" />
                    {t('table.' + col)}
                  </label>
                ))}
              </div>
            )}
            
            <button onClick={() => { setShowExport(!showExport); setShowColumns(false); }} className="p-1 hover:bg-gray-200 rounded"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg></button>
            
            {showExport && (
              <div className="absolute top-full mt-1 right-0 bg-white border border-gray-200 shadow-xl rounded p-2 w-32 z-[100] flex flex-col">
                {['JSON', 'XML', 'CSV', 'TXT', 'Excel'].map(f => (
                  <button key={f} className="text-left px-2 py-1 text-sm hover:bg-gray-100 rounded">{f}</button>
                ))}
              </div>
            )}
            
            <button onClick={() => setShowSearch(!showSearch)} className={"p-1 rounded " + (showSearch ? "bg-blue-100 text-blue-600" : "hover:bg-gray-200")}><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg></button>
          </div>
        </div>

        {isListView ? (
          <div className="space-y-4">
             {filteredOrders.map((order, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 bg-gray-50 flex flex-col gap-2 text-sm">
                <div className="flex justify-between items-center border-b pb-2 mb-2">
                   <div className="font-bold text-gray-800">{t('table.orderId')}: {order.id}</div>
                   <div className="flex gap-2"><button onClick={() => openDetails(order)} className="bg-blue-500 text-white px-3 py-1 rounded text-xs">{t('table.details')}</button></div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div><span className="text-gray-500 block text-xs">{t('table.merchant')}</span>{order.merchantName}</div>
                  <div><span className="text-gray-500 block text-xs">{t('table.customer')}</span>{order.customerName}</div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto border border-gray-200 rounded-lg w-full">
            <table className="w-full text-sm text-left text-gray-600 whitespace-nowrap min-w-max">
              <thead className="bg-gray-50 text-gray-700 font-medium border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 w-10"><input type="checkbox" /></th>
                  {visibleCols.id && <th className="px-4 py-3">{t('table.orderId')}</th>}
                  {visibleCols.merchantId && <th className="px-4 py-3">{t('table.merchantId')}</th>}
                  {visibleCols.merchant && <th className="px-4 py-3">{t('table.merchant')}</th>}
                  {visibleCols.note && <th className="px-4 py-3">{t('table.note')}</th>}
                  {visibleCols.customer && <th className="px-4 py-3">{t('table.customer')}</th>}
                  {visibleCols.customerId && <th className="px-4 py-3">{t('table.customerId')}</th>}
                  {visibleCols.status && <th className="px-4 py-3">{t('table.status')}</th>}
                  {visibleCols.price && <th className="px-4 py-3">{t('table.totalPrice')}</th>}
                  {visibleCols.profit && <th className="px-4 py-3">{t('table.profit')}</th>}
                  {visibleCols.cost && <th className="px-4 py-3">{t('table.cost')}</th>}
                  {visibleCols.points && <th className="px-4 py-3">{t('table.points')}</th>}
                  {visibleCols.createTime && <th className="px-4 py-3">{t('table.createTime')}</th>}
                  {visibleCols.isVirtual && <th className="px-4 py-3">{t('table.isVirtual')}</th>}
                  <th className="px-4 py-3 text-center sticky right-0 bg-gray-50 z-10 shadow-[-4px_0_10px_rgba(0,0,0,0.05)]">{t('table.action')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredOrders.map((order, index) => (
                  <tr key={index} className="hover:bg-gray-50 group">
                    <td className="px-4 py-3"><input type="checkbox" /></td>
                    {visibleCols.id && <td className="px-4 py-3 font-medium">{order.id}</td>}
                    {visibleCols.merchantId && <td className="px-4 py-3">{order.merchantId}</td>}
                    {visibleCols.merchant && <td className="px-4 py-3">{order.merchantName}</td>}
                    {visibleCols.note && <td className="px-4 py-3 text-xs text-gray-400">{order.note || '-'}</td>}
                    {visibleCols.customer && <td className="px-4 py-3">{order.customerName}</td>}
                    {visibleCols.customerId && <td className="px-4 py-3">{order.customerId}</td>}
                    {visibleCols.status && <td className="px-4 py-3"><span className="text-teal-600 bg-teal-50 px-2 py-1 rounded text-xs">{order.status}</span></td>}
                    {visibleCols.price && <td className="px-4 py-3 font-bold">{order.price}</td>}
                    {visibleCols.profit && <td className="px-4 py-3 text-green-600">{order.profit}</td>}
                    {visibleCols.cost && <td className="px-4 py-3">{order.cost}</td>}
                    {visibleCols.points && <td className="px-4 py-3">{order.points}</td>}
                    {visibleCols.createTime && <td className="px-4 py-3 text-xs">{order.createTime}</td>}
                    {visibleCols.isVirtual && <td className="px-4 py-3">{order.isVirtual ? t('table.yes') : t('table.no')}</td>}
                    <td className="px-4 py-3 text-center sticky right-0 bg-white group-hover:bg-gray-50 z-10 shadow-[-4px_0_10px_rgba(0,0,0,0.05)]">
                      <button onClick={() => openDetails(order)} className="bg-blue-500 text-white px-3 py-1 rounded text-xs">{t('table.details')}</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}