import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Modal from '../components/Modal';

export default function AutoOrders() {
  const { t } = useTranslation();
  const [showSearch, setShowSearch] = useState(false);
  const [isListView, setIsListView] = useState(false);
  
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isBatchAddOpen, setIsBatchAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [editingOrder, setEditingOrder] = useState<any>(null);

  const [orders, setOrders] = useState([
    { id: '176417', merchant: 'VELA', merchantUserId: '90726', user: '洪琛', qty: 1, startTime: '2026-11-28 11:54:37', status: 'Pending', createTime: '2026-11-27 19:33:24', updateTime: '2026-11-27 19:33:24' },
    { id: '176416', merchant: 'VELA', merchantUserId: '90726', user: '严珊玲', qty: 1, startTime: '2026-11-28 09:06:22', status: 'Pending', createTime: '2026-11-27 19:33:24', updateTime: '2026-11-27 19:33:24' },
    { id: '176415', merchant: 'VELA', merchantUserId: '90726', user: '柯祥蕊', qty: 1, startTime: '2026-11-27 19:32:21', status: 'Completed', createTime: '2026-11-27 19:33:24', updateTime: '2026-11-27 19:33:24' },
  ]);

  const [newOrder, setNewOrder] = useState({ merchant: 'VELA', user: '', product: '', qty: 1, logistics: '' });
  const [batchOrders, setBatchOrders] = useState([{ merchant: 'VELA', user: '', product: '', qty: 1, startTime: '' }]);

  const openDetails = (order: any) => {
    setSelectedOrder(order);
    setIsDetailsOpen(true);
  };

  const handleSaveOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
    const orderToAdd = { id: Math.floor(Math.random() * 100000).toString(), merchant: newOrder.merchant, merchantUserId: '00000', user: newOrder.user, qty: newOrder.qty, startTime: now, status: 'Pending', createTime: now, updateTime: now };
    setOrders([orderToAdd, ...orders]);
    setIsAddOpen(false);
    setNewOrder({ merchant: 'VELA', user: '', product: '', qty: 1, logistics: '' });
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
      merchant: b.merchant, merchantUserId: '00000', user: b.user  || 'Unknown', qty: b.qty, startTime: b.startTime || now, status: 'Pending', createTime: now, updateTime: now
    }));
    setOrders([...newOrdersArray, ...orders]);
    setIsBatchAddOpen(false);
    setBatchOrders([{ merchant: 'VELA', user: '', product: '', qty: 1, startTime: '' }]);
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

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 relative">
      <Modal isOpen={isDetailsOpen} onClose={() => setIsDetailsOpen(false)} title={t('table.orderDetails')}>
        {selectedOrder && (
          <div className="grid grid-cols-2 gap-4">
             <div className="bg-gray-50 p-3 rounded border"><p className="text-xs text-gray-500">{t('table.id')}</p><p>{selectedOrder.id}</p></div>
             <div className="bg-gray-50 p-3 rounded border"><p className="text-xs text-gray-500">{t('table.merchant')}</p><p>{selectedOrder.merchant}</p></div>
             <div className="bg-gray-50 p-3 rounded border"><p className="text-xs text-gray-500">{t('table.user')}</p><p>{selectedOrder.user}</p></div>
             <div className="bg-gray-50 p-3 rounded border"><p className="text-xs text-gray-500">{t('table.quantity')}</p><p>{selectedOrder.qty}</p></div>
          </div>
        )}
      </Modal>

      <Modal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} title={t('table.addNewOrder')}>
        <form onSubmit={handleSaveOrder} className="space-y-4">
          <div>
            <label className="block text-sm mb-1 font-medium">{t('table.selectMerchant')}:</label>
            <select className="w-full border p-2 rounded" value={newOrder.merchant} onChange={(e) => setNewOrder({...newOrder, merchant: e.target.value})}>
              <option value="VELA">VELA</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm mb-1 font-medium">{t('table.selectUser')}:</label>
            <div className="flex gap-2">
              <input type="text" className="flex-1 border p-2 rounded bg-gray-50" readOnly placeholder="..." />
              <button type="button" className="bg-blue-600 text-white px-4 py-2 rounded">{t('table.selectUser')}</button>
            </div>
          </div>
          <div>
            <label className="block text-sm mb-1 font-medium">{t('table.selectProduct')}:</label>
            <div className="flex gap-2">
              <input type="text" className="flex-1 border p-2 rounded bg-gray-50" readOnly placeholder="..." />
              <button type="button" className="bg-blue-600 text-white px-4 py-2 rounded">{t('table.selectProduct')}</button>
            </div>
          </div>
          <div>
            <label className="block text-sm mb-1 font-medium">{t('table.quantity')}:</label>
            <input type="number" className="w-full border p-2 rounded" value={newOrder.qty} onChange={(e) => setNewOrder({...newOrder, qty: Number(e.target.value)})} />
          </div>
          <div>
            <label className="block text-sm mb-1 font-medium">{t('table.logisticsInfo')}:</label>
            <textarea rows={3} className="w-full border p-2 rounded" placeholder="..." />
          </div>
          <div className="flex justify-end pt-2">
            <button type="submit" className="bg-blue-600 text-white px-8 py-2 rounded">{t('table.confirm')}</button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} title={t('table.editOrder')}>
        {editingOrder && (
          <form onSubmit={handleUpdateOrder} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-sm mb-1">{t('table.id')}</label><input type="text" className="w-full border p-2 rounded bg-gray-100" value={editingOrder.id} readOnly /></div>
              <div><label className="block text-sm mb-1">{t('table.user')}</label><input type="text" className="w-full border p-2 rounded" value={editingOrder.user} onChange={(e) => setEditingOrder({...editingOrder, user: e.target.value})} /></div>
              <div><label className="block text-sm mb-1">{t('table.merchant')}</label><input type="text" className="w-full border p-2 rounded" value={editingOrder.merchant} onChange={(e) => setEditingOrder({...editingOrder, merchant: e.target.value})} /></div>
              <div><label className="block text-sm mb-1">{t('table.quantity')}</label><input type="number" className="w-full border p-2 rounded" value={editingOrder.qty} onChange={(e) => setEditingOrder({...editingOrder, qty: Number(e.target.value)})} /></div>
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
                  <th className="px-3 py-2">{t('table.selectProduct')}</th>
                  <th className="px-3 py-2">{t('table.qty')}</th>
                  <th className="px-3 py-2">{t('table.startTime')}</th>
                  <th className="px-3 py-2">{t('table.action')}</th>
                </tr>
              </thead>
              <tbody>
                {batchOrders.map((row, index) => (
                  <tr key={index} className="border-b">
                    <td className="p-2"><select className="border rounded p-1 w-full" value={row.merchant} onChange={(e) => handleBatchChange(index, 'merchant', e.target.value)}><option value="VELA">VELA</option></select></td>
                    <td className="p-2"><input type="text" className="border rounded p-1 w-full" value={row.user} onChange={(e) => handleBatchChange(index, 'user', e.target.value)} /></td>
                    <td className="p-2"><input type="text" className="border rounded p-1 w-full" value={row.product} onChange={(e) => handleBatchChange(index, 'product', e.target.value)} /></td>
                    <td className="p-2"><input type="number" className="border rounded p-1 w-16" value={row.qty} onChange={(e) => handleBatchChange(index, 'qty', Number(e.target.value))} /></td>
                    <td className="p-2"><input type="date" className="border rounded p-1 w-full" value={row.startTime} onChange={(e) => handleBatchChange(index, 'startTime', e.target.value)} /></td>
                    <td className="p-2 text-center"><button type="button" onClick={() => setBatchOrders(batchOrders.filter((_, i) => i !== index))} className="text-red-500 font-bold">X</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button onClick={() => setBatchOrders([...batchOrders, { merchant: 'VELA', user: '', product: '', qty: 1, startTime: '' }])} className="bg-teal-500 text-white px-4 py-2 rounded text-sm">+ {t('table.addRow')}</button>
          <div className="flex justify-end pt-4 border-t"><button onClick={handleSaveBatch} className="bg-blue-600 text-white px-8 py-2 rounded">{t('table.confirm')}</button></div>
        </div>
      </Modal>

      <div className="p-4">
        {showSearch && (
          <div className="bg-gray-50 p-4 mb-4 rounded border shadow-sm">
            <div className="grid grid-cols-3 gap-4 mb-4">
               <input type="text" placeholder={t('table.id')} className="border p-2 rounded text-sm" />
               <input type="text" placeholder={t('table.merchant')} className="border p-2 rounded text-sm" />
               <input type="text" placeholder={t('table.user')} className="border p-2 rounded text-sm" />
            </div>
          </div>
        )}

        <div className="flex justify-between items-center mb-4">
          <div className="flex gap-2">
            <button className="bg-[#1e1e2d] text-white p-2 rounded"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg></button>
            <button onClick={() => setIsAddOpen(true)} className="bg-teal-500 text-white px-4 py-2 rounded text-sm hover:bg-teal-600">+ {t('table.add')}</button>
            <button onClick={() => setIsBatchAddOpen(true)} className="bg-teal-500 text-white px-4 py-2 rounded text-sm hover:bg-teal-600">+ {t('table.batchAdd')}</button>
          </div>
          
          <div className="flex gap-2 border border-gray-300 rounded p-1 bg-gray-50 text-gray-600">
            <button onClick={() => setIsListView(!isListView)} className={'p-1 rounded ' + (isListView ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-200')}><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"></path></svg></button>
            <button className="p-1 hover:bg-gray-200 rounded"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg></button>
            <button className="p-1 hover:bg-gray-200 rounded"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg></button>
            <button onClick={() => setShowSearch(!showSearch)} className={'p-1 rounded ' + (showSearch ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-200')}><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg></button>
          </div>
        </div>

        {isListView ? (
          <div className="space-y-4">
            {orders.map((order, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 bg-gray-50 flex flex-col gap-2 text-sm">
                <div className="flex justify-between items-center border-b pb-2 mb-2">
                   <div className="font-bold text-gray-800">{t('table.id')}: {order.id}</div>
                   <div className="flex gap-2">
                      <button onClick={() => openEdit(order)} className="bg-teal-500 text-white px-3 py-1 rounded text-xs">{t('table.edit')}</button>
                      <button onClick={() => openDetails(order)} className="bg-blue-500 text-white px-3 py-1 rounded text-xs">{t('table.details')}</button>
                   </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div><span className="text-gray-500 block text-xs">{t('table.merchant')}</span>{order.merchant}</div>
                  <div><span className="text-gray-500 block text-xs">{t('table.user')}</span>{order.user}</div>
                  <div><span className="text-gray-500 block text-xs">{t('table.quantity')}</span>{order.qty}</div>
                  <div><span className="text-gray-500 block text-xs">{t('table.startTime')}</span>{order.startTime}</div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto border border-gray-200 rounded-lg">
            <table className="min-w-full text-sm text-left text-gray-600 whitespace-nowrap">
              <thead className="bg-gray-50 text-gray-700 font-medium border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 w-10"><input type="checkbox" /></th>
                  <th className="px-4 py-3">{t('table.id')}</th>
                  <th className="px-4 py-3">{t('table.merchant')}</th>
                  <th className="px-4 py-3">{t('table.merchantUserId')}</th>
                  <th className="px-4 py-3">{t('table.user')}</th>
                  <th className="px-4 py-3">{t('table.quantity')}</th>
                  <th className="px-4 py-3">{t('table.startTime')}</th>
                  <th className="px-4 py-3">{t('table.status')}</th>
                  <th className="px-4 py-3">{t('table.createTime')}</th>
                  <th className="px-4 py-3">{t('table.updateTime')}</th>
                  <th className="px-4 py-3 text-center">{t('table.action')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {orders.map((order, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-4 py-3"><input type="checkbox" /></td>
                    <td className="px-4 py-3 font-medium">{order.id}</td>
                    <td className="px-4 py-3">{order.merchant}</td>
                    <td className="px-4 py-3">{order.merchantUserId}</td>
                    <td className="px-4 py-3">{order.user}</td>
                    <td className="px-4 py-3">{order.qty}</td>
                    <td className="px-4 py-3 text-xs">{order.startTime}</td>
                    <td className="px-4 py-3"><span className="text-teal-600 bg-teal-50 px-2 py-1 rounded text-xs">{order.status === 'Pending' ? t('tabs.pending') : t('tabs.completed')}</span></td>
                    <td className="px-4 py-3 text-xs">{order.createTime}</td>
                    <td className="px-4 py-3 text-xs">{order.updateTime}</td>
                    <td className="px-4 py-3 text-center flex justify-center gap-1">
                      <button onClick={() => openEdit(order)} className="bg-teal-500 text-white px-2 py-1 rounded text-xs">{t('table.edit')}</button>
                      <button onClick={() => openDetails(order)} className="bg-blue-500 text-white px-2 py-1 rounded text-xs">{t('table.details')}</button>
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