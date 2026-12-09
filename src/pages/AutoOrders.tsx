import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Modal from '../components/Modal';

export default function AutoOrders() {
  const { t } = useTranslation();
  
  const [showSearch, setShowSearch] = useState(false);
  const [isListView, setIsListView] = useState(false);
  const [showColumns, setShowColumns] = useState(false); 
  const [showExport, setShowExport] = useState(false); 
  
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isBatchAddOpen, setIsBatchAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [editingOrder, setEditingOrder] = useState<any>(null);

  const [visibleCols, setVisibleCols] = useState({
    id: true, merchantId: true, merchantUserId: true, user: true, qty: true, startTime: true, status: true, createTime: true, updateTime: true
  });

  const toggleColumn = (col: keyof typeof visibleCols) => {
    setVisibleCols(prev => ({ ...prev, [col]: !prev[col] }));
  };

  const [orders, setOrders] = useState([
    { id: '176417', merchantId: '90726', merchantUserId: '5251', user: '洪琛', qty: 1, startTime: '2026-11-28 11:54:37', status: 'Status 0', createTime: '2026-11-27 19:33:24', updateTime: '2026-11-27 19:33:24' },
    { id: '176416', merchantId: '90726', merchantUserId: '5251', user: '严珊玲', qty: 1, startTime: '2026-11-28 09:06:22', status: 'Status 0', createTime: '2026-11-27 19:33:24', updateTime: '2026-11-27 19:33:24' },
    { id: '176415', merchantId: '90726', merchantUserId: '5251', user: '柯祥蕊', qty: 1, startTime: '2026-11-27 19:32:21', status: 'Status 2', createTime: '2026-11-27 19:33:24', updateTime: '2026-11-27 19:33:24' },
    { id: '176414', merchantId: '90736', merchantUserId: '5251', user: '廖伟艺', qty: 1, startTime: '2026-11-27 23:12:44', status: 'Status 0', createTime: '2026-11-27 19:33:03', updateTime: '2026-11-27 19:33:03' },
    { id: '176413', merchantId: '90736', merchantUserId: '5251', user: '洪顺环', qty: 1, startTime: '2026-11-27 22:21:35', status: 'Status 0', createTime: '2026-11-27 19:33:03', updateTime: '2026-11-27 19:33:03' },
    { id: '176412', merchantId: '90736', merchantUserId: '5251', user: '汤荔豪', qty: 1, startTime: '2026-11-27 21:32:31', status: 'Status 0', createTime: '2026-11-27 19:33:03', updateTime: '2026-11-27 19:33:03' },
    { id: '176411', merchantId: '90736', merchantUserId: '5251', user: '萧薇璐', qty: 1, startTime: '2026-11-27 21:08:25', status: 'Status 0', createTime: '2026-11-27 19:33:03', updateTime: '2026-11-27 19:33:03' },
    { id: '176410', merchantId: '90736', merchantUserId: '5251', user: '潘达', qty: 1, startTime: '2026-11-27 20:55:20', status: 'Status 1', createTime: '2026-11-27 19:33:03', updateTime: '2026-11-27 19:33:03' },
    { id: '176409', merchantId: '90736', merchantUserId: '5251', user: '王伟英', qty: 1, startTime: '2026-11-27 20:10:12', status: 'Status 0', createTime: '2026-11-27 19:33:03', updateTime: '2026-11-27 19:33:03' },
    { id: '176408', merchantId: '90736', merchantUserId: '5251', user: '游春霞', qty: 1, startTime: '2026-11-27 19:45:06', status: 'Status 0', createTime: '2026-11-27 19:33:03', updateTime: '2026-11-27 19:33:03' },
  ]);

  const [newOrder, setNewOrder] = useState({ merchantId: 'VELA', userId: '', qty: 1, status: 'Status 0' });
  const [batchOrders, setBatchOrders] = useState([{ merchantId: 'VELA', userId: '', qty: 1, startTime: '' }]);

  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;
  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = orders.slice(indexOfFirstRow, indexOfLastRow);

  const openDetails = (order: any) => {
    setSelectedOrder(order);
    setIsDetailsOpen(true);
  };

  const openEdit = (order: any) => {
    setEditingOrder({ ...order });
    setIsEditOpen(true);
  };
  const handleUpdateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedOrders = orders.map(o => o.id === editingOrder.id ? editingOrder : o);
    setOrders(updatedOrders);
    setIsEditOpen(false);
  };

  const handleSaveOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
    const orderToAdd = { id: Math.floor(Math.random() * 100000).toString(), merchantId: newOrder.merchantId, merchantUserId: '00000', user: newOrder.userId, qty: newOrder.qty, startTime: now, status: newOrder.status, createTime: now, updateTime: now };
    setOrders([orderToAdd, ...orders]);
    setIsAddOpen(false);
  };

  const handleBatchChange = (index: number, field: string, value: string | number) => {
    const updated = [...batchOrders];
    updated[index] = { ...updated[index], [field]: value };
    setBatchOrders(updated);
  };

  const handleSaveBatch = () => {
    const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
    const newOrdersArray = batchOrders.map((b, index) => ({
      id: (Math.floor(Math.random() * 100000) + index).toString(),
      merchantId: b.merchantId, merchantUserId: '00000', user: b.userId ? b.userId : 'Unknown', qty: b.qty, startTime: b.startTime ? b.startTime : now, status: 'Status 0', createTime: now, updateTime: now
    }));
    setOrders([...newOrdersArray, ...orders]);
    setIsBatchAddOpen(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 relative">
      
      <Modal isOpen={isDetailsOpen} onClose={() => setIsDetailsOpen(false)} title={t('table.orderDetails')}>
        {selectedOrder && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="bg-gray-50 p-3 rounded border"><p className="text-xs text-gray-500">{t('table.id')}</p><p className="font-medium">{selectedOrder.id}</p></div>
             <div className="bg-gray-50 p-3 rounded border"><p className="text-xs text-gray-500">{t('table.merchantId')}</p><p>{selectedOrder.merchantId}</p></div>
             <div className="bg-gray-50 p-3 rounded border"><p className="text-xs text-gray-500">{t('table.merchantUserId')}</p><p>{selectedOrder.merchantUserId}</p></div>
             <div className="bg-gray-50 p-3 rounded border"><p className="text-xs text-gray-500">{t('table.user')}</p><p>{selectedOrder.user}</p></div>
             <div className="bg-gray-50 p-3 rounded border"><p className="text-xs text-gray-500">{t('table.quantity')}</p><p>{selectedOrder.qty}</p></div>
             <div className="bg-gray-50 p-3 rounded border"><p className="text-xs text-gray-500">{t('table.startTime')}</p><p>{selectedOrder.startTime}</p></div>
             <div className="bg-gray-50 p-3 rounded border"><p className="text-xs text-gray-500">{t('table.status')}</p><p>{selectedOrder.status}</p></div>
             <div className="bg-gray-50 p-3 rounded border"><p className="text-xs text-gray-500">{t('table.createTime')}</p><p>{selectedOrder.createTime}</p></div>
             <div className="bg-gray-50 p-3 rounded border"><p className="text-xs text-gray-500">{t('table.updateTime')}</p><p>{selectedOrder.updateTime}</p></div>
          </div>
        )}
      </Modal>

      <Modal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} title={t('table.addNewOrder')}>
        <form onSubmit={handleSaveOrder} className="space-y-4">
          <div><label className="block text-sm mb-1 font-medium">{t('table.selectMerchant')}:</label><select className="w-full border p-2 rounded" value={newOrder.merchantId} onChange={(e) => setNewOrder({...newOrder, merchantId: e.target.value})}><option value="VELA">VELA</option></select></div>
          <div><label className="block text-sm mb-1 font-medium">{t('table.selectUser')}:</label><input type="text" className="w-full border p-2 rounded" value={newOrder.userId} onChange={(e) => setNewOrder({...newOrder, userId: e.target.value})} required /></div>
          <div><label className="block text-sm mb-1 font-medium">{t('table.quantity')}:</label><input type="number" className="w-full border p-2 rounded" value={newOrder.qty} onChange={(e) => setNewOrder({...newOrder, qty: Number(e.target.value)})} /></div>
          <div className="flex justify-end pt-2"><button type="submit" className="bg-blue-600 text-white px-8 py-2 rounded">{t('table.confirm')}</button></div>
        </form>
      </Modal>

      <Modal isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} title={t('table.editOrder')}>
        {editingOrder && (
          <form onSubmit={handleUpdateOrder} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="block text-sm mb-1">{t('table.id')}</label><input type="text" className="w-full border p-2 rounded bg-gray-100" value={editingOrder.id} readOnly /></div>
              <div><label className="block text-sm mb-1">{t('table.merchantId')}</label><input type="text" className="w-full border p-2 rounded" value={editingOrder.merchantId} onChange={(e) => setEditingOrder({...editingOrder, merchantId: e.target.value})} /></div>
              <div><label className="block text-sm mb-1">{t('table.merchantUserId')}</label><input type="text" className="w-full border p-2 rounded" value={editingOrder.merchantUserId} onChange={(e) => setEditingOrder({...editingOrder, merchantUserId: e.target.value})} /></div>
              <div><label className="block text-sm mb-1">{t('table.user')}</label><input type="text" className="w-full border p-2 rounded" value={editingOrder.user} onChange={(e) => setEditingOrder({...editingOrder, user: e.target.value})} /></div>
              <div><label className="block text-sm mb-1">{t('table.quantity')}</label><input type="number" className="w-full border p-2 rounded" value={editingOrder.qty} onChange={(e) => setEditingOrder({...editingOrder, qty: Number(e.target.value)})} /></div>
              <div><label className="block text-sm mb-1">{t('table.startTime')}</label><input type="text" className="w-full border p-2 rounded" value={editingOrder.startTime} onChange={(e) => setEditingOrder({...editingOrder, startTime: e.target.value})} /></div>
              <div><label className="block text-sm mb-1">{t('table.status')}</label><select className="w-full border p-2 rounded" value={editingOrder.status} onChange={(e) => setEditingOrder({...editingOrder, status: e.target.value})}><option value="Status 0">Status 0</option><option value="Status 1">Status 1</option><option value="Status 2">Status 2</option></select></div>
              <div><label className="block text-sm mb-1">{t('table.createTime')}</label><input type="text" className="w-full border p-2 rounded bg-gray-100" value={editingOrder.createTime} readOnly /></div>
              <div><label className="block text-sm mb-1">{t('table.updateTime')}</label><input type="text" className="w-full border p-2 rounded bg-gray-100" value={editingOrder.updateTime} readOnly /></div>
            </div>
            <div className="flex justify-end pt-2"><button type="submit" className="bg-blue-600 text-white px-8 py-2 rounded">{t('table.save')}</button></div>
          </form>
        )}
      </Modal>

      <Modal isOpen={isBatchAddOpen} onClose={() => setIsBatchAddOpen(false)} title={t('table.batchAdd')}>
        <div className="space-y-4">
          <div className="overflow-x-auto border rounded">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-3 py-2">{t('table.merchant')}</th>
                  <th className="px-3 py-2">{t('table.user')}</th>
                  <th className="px-3 py-2">{t('table.qty')}</th>
                  <th className="px-3 py-2">{t('table.startTime')}</th>
                  <th className="px-3 py-2">{t('table.action')}</th>
                </tr>
              </thead>
              <tbody>
                {batchOrders.map((row, index) => (
                  <tr key={index} className="border-b">
                    <td className="p-2"><select className="border rounded p-1 w-full" value={row.merchantId} onChange={(e) => handleBatchChange(index, 'merchantId', e.target.value)}><option value="VELA">VELA</option></select></td>
                    <td className="p-2"><input type="text" className="border rounded p-1 w-full" value={row.userId} onChange={(e) => handleBatchChange(index, 'userId', e.target.value)} /></td>
                    <td className="p-2"><input type="number" className="border rounded p-1 w-16" value={row.qty} onChange={(e) => handleBatchChange(index, 'qty', Number(e.target.value))} /></td>
                    <td className="p-2"><input type="date" className="border rounded p-1 w-full" value={row.startTime} onChange={(e) => handleBatchChange(index, 'startTime', e.target.value)} /></td>
                    <td className="p-2 text-center"><button type="button" onClick={() => setBatchOrders(batchOrders.filter((_, i) => i !== index))} className="text-red-500 font-bold">X</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button onClick={() => setBatchOrders([...batchOrders, { merchantId: 'VELA', userId: '', qty: 1, startTime: '' }])} className="bg-teal-500 text-white px-4 py-2 rounded text-sm">+ {t('table.addRow')}</button>
          <div className="flex justify-end pt-4 border-t"><button onClick={handleSaveBatch} className="bg-blue-600 text-white px-8 py-2 rounded">{t('table.confirm')}</button></div>
        </div>
      </Modal>

      <div className="p-3 md:p-4">
        {showSearch && (
          <div className="bg-gray-50 p-4 mb-4 rounded border shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
               <input type="text" placeholder={t('table.id')} className="border p-2 rounded text-sm w-full" />
               <input type="text" placeholder={t('table.merchant')} className="border p-2 rounded text-sm w-full" />
               <input type="text" placeholder={t('table.user')} className="border p-2 rounded text-sm w-full" />
               <input type="text" placeholder={t('table.status')} className="border p-2 rounded text-sm w-full" />
            </div>
            <div className="flex justify-end gap-2"><button className="bg-teal-500 text-white px-4 py-2 rounded text-sm">{t('table.submit')}</button></div>
          </div>
        )}

        <div className="flex justify-between items-center mb-4 overflow-x-auto whitespace-nowrap pb-2">
          <div className="flex gap-2">
            <button className="bg-[#1e1e2d] text-white p-2 rounded"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg></button>
            <button onClick={() => setIsAddOpen(true)} className="bg-teal-500 text-white px-3 md:px-4 py-2 rounded text-sm">+ {t('table.add')}</button>
            <button onClick={() => setIsBatchAddOpen(true)} className="bg-teal-500 text-white px-3 md:px-4 py-2 rounded text-sm">+ {t('table.batchAdd')}</button>
          </div>
          
          <div className="flex gap-1 md:gap-2 border border-gray-300 rounded p-1 bg-gray-50 text-gray-600 relative z-[100]">
            <button onClick={() => setIsListView(!isListView)} className={"p-1 rounded " + (isListView ? "bg-blue-100 text-blue-600" : "hover:bg-gray-200")}><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"></path></svg></button>
            <button onClick={() => { setShowColumns(!showColumns); setShowExport(false); }} className="p-1 hover:bg-gray-200 rounded"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg></button>
            
            {showColumns && (
              <div className="absolute top-full mt-1 right-0 bg-white border border-gray-200 shadow-xl rounded p-3 w-52 z-[100] flex flex-col gap-2 max-h-60 overflow-y-auto">
                <p className="text-xs font-bold text-gray-500 mb-1 border-b pb-1">{t('table.columns')}</p>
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
            {currentRows.map((order, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 bg-gray-50 flex flex-col text-sm">
                <div className="flex py-1"><span className="w-32 text-gray-500 font-medium">Id</span> <span>{order.id}</span></div>
                <div className="flex py-1"><span className="w-32 text-gray-500 font-medium">Mer_id</span> <span>{order.merchantId}</span></div>
                <div className="flex py-1"><span className="w-32 text-gray-500 font-medium">商户的用户ID</span> <span>{order.merchantUserId}</span></div>
                <div className="flex py-1"><span className="w-32 text-gray-500 font-medium">User_id</span> <span>{order.user}</span></div>
                <div className="flex py-1"><span className="w-32 text-gray-500 font-medium">Num</span> <span>{order.qty}</span></div>
                <div className="flex py-1"><span className="w-32 text-gray-500 font-medium">Start_time</span> <span>{order.startTime}</span></div>
                <div className="flex py-1"><span className="w-32 text-gray-500 font-medium">Status</span> <span>{order.status}</span></div>
                <div className="flex py-1"><span className="w-32 text-gray-500 font-medium">Createtime</span> <span>{order.createTime}</span></div>
                <div className="flex py-1"><span className="w-32 text-gray-500 font-medium">Updatetime</span> <span>{order.updateTime}</span></div>
                
                <div className="flex gap-2 mt-3 pt-3 border-t border-gray-200">
                  <button onClick={() => openEdit(order)} className="bg-teal-500 text-white px-3 py-1 rounded text-xs">{t('table.edit')}</button>
                  <button onClick={() => openDetails(order)} className="bg-blue-500 text-white px-3 py-1 rounded text-xs">{t('table.details')}</button>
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
                  {visibleCols.id && <th className="px-4 py-3">{t('table.id')}</th>}
                  {visibleCols.merchantId && <th className="px-4 py-3">{t('table.merchantId')}</th>}
                  {visibleCols.merchantUserId && <th className="px-4 py-3">{t('table.merchantUserId')}</th>}
                  {visibleCols.user && <th className="px-4 py-3">{t('table.user')}</th>}
                  {visibleCols.qty && <th className="px-4 py-3">{t('table.quantity')}</th>}
                  {visibleCols.startTime && <th className="px-4 py-3">{t('table.startTime')}</th>}
                  {visibleCols.status && <th className="px-4 py-3">{t('table.status')}</th>}
                  {visibleCols.createTime && <th className="px-4 py-3">{t('table.createTime')}</th>}
                  {visibleCols.updateTime && <th className="px-4 py-3">{t('table.updateTime')}</th>}
                  <th className="px-4 py-3 text-center sticky right-0 bg-gray-50 z-10 shadow-[-4px_0_10px_rgba(0,0,0,0.05)]">{t('table.action')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {currentRows.map((order, index) => (
                  <tr key={index} className="hover:bg-gray-50 group">
                    <td className="px-4 py-3"><input type="checkbox" /></td>
                    {visibleCols.id && <td className="px-4 py-3 font-medium">{order.id}</td>}
                    {visibleCols.merchantId && <td className="px-4 py-3">{order.merchantId}</td>}
                    {visibleCols.merchantUserId && <td className="px-4 py-3">{order.merchantUserId}</td>}
                    {visibleCols.user && <td className="px-4 py-3">{order.user}</td>}
                    {visibleCols.qty && <td className="px-4 py-3">{order.qty}</td>}
                    {visibleCols.startTime && <td className="px-4 py-3 text-xs">{order.startTime}</td>}
                    {visibleCols.status && <td className="px-4 py-3"><span className="text-teal-600 bg-teal-50 px-2 py-1 rounded text-xs">{order.status}</span></td>}
                    {visibleCols.createTime && <td className="px-4 py-3 text-xs">{order.createTime}</td>}
                    {visibleCols.updateTime && <td className="px-4 py-3 text-xs">{order.updateTime}</td>}
                    <td className="px-4 py-3 text-center sticky right-0 bg-white group-hover:bg-gray-50 z-10 shadow-[-4px_0_10px_rgba(0,0,0,0.05)]">
                      <div className="flex justify-center gap-1">
                        <button onClick={() => openEdit(order)} className="bg-teal-500 text-white px-2 py-1 rounded text-xs">{t('table.edit')}</button>
                        <button onClick={() => openDetails(order)} className="bg-blue-500 text-white px-2 py-1 rounded text-xs">{t('table.details')}</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex flex-col md:flex-row justify-between items-center mt-4 text-sm text-gray-600 gap-4">
          <div>
            Showing {indexOfFirstRow + 1} to {Math.min(indexOfLastRow, orders.length)} of {orders.length} rows
          </div>
          <div className="flex items-center gap-2">
            <select className="border p-1 rounded bg-white">
              <option>{rowsPerPage} rows per page</option>
            </select>
            <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1} className="px-3 py-1 border rounded hover:bg-gray-100 disabled:opacity-50">Previous</button>
            <button className="px-3 py-1 bg-blue-600 text-white rounded">{currentPage}</button>
            <button onClick={() => setCurrentPage(prev => prev + 1)} disabled={indexOfLastRow >= orders.length} className="px-3 py-1 border rounded hover:bg-gray-100 disabled:opacity-50">Next</button>
          </div>
        </div>

      </div>
    </div>
  );
}