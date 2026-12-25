import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getStoreById, getProductsByStore } from '../../services/api';
import type  { Store, Product } from '../../types';
import { ArrowLeft, Star } from 'lucide-react';

export default function StorePage() {
  const { storeId } = useParams();
  const navigate = useNavigate();
  const [store, setStore] = useState<Store | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [activeTab, setActiveTab] = useState('Home');

  useEffect(() => {
    if (storeId) {
      getStoreById(Number(storeId)).then(s => s && setStore(s));
      getProductsByStore(Number(storeId)).then(p => setProducts(p));
    }
  }, [storeId]);

  if (!store) {
    return <div className="p-10 text-center">Loading...</div>;
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-600 hover:text-violet-600 mb-6">
        <ArrowLeft size={20} /> Back
      </button>

      {/* معلومات المتجر */}
      <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-6 border-b pb-6">
        <img src={store.logo} alt={store.name} className="w-20 h-20 rounded-full object-cover" />
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-800">{store.name}</h1>
          <p className="text-sm text-gray-500">Views: {store.views}</p>
          <div className="flex items-center gap-1 text-yellow-400 mt-1">
            {[...Array(5)].map((_, i) => <Star key={i} size={16} fill={i < Math.round(store.rating) ? 'currentColor' : 'none'} />)}
            <span className="text-xs text-gray-500 ml-1">{store.rating}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded text-sm">Consult</button>
          <button className="bg-[#c2214a] hover:bg-red-800 text-white px-4 py-2 rounded text-sm">focus on</button>
        </div>
      </div>

      {/* التبويبات */}
      <div className="flex border-b border-gray-200 mb-6 text-sm">
        {['Home', 'Introduction'].map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} className={"px-6 py-3 " + (activeTab === tab ? 'border-b-2 border-violet-600 text-violet-600 font-semibold' : 'text-gray-500')}>
            {tab}
          </button>
        ))}
      </div>

      {/* المحتوى */}
      {activeTab === 'Home' ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.map(product => (
            <div key={product.id} onClick={() => navigate('/store/product/' + product.id)} className="bg-white rounded-lg shadow-sm border border-gray-100 group cursor-pointer flex flex-col">
              <div className="p-2 flex justify-center bg-white h-32 md:h-40 overflow-hidden">
                <img src={product.img} alt={product.name} className="h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="p-3 border-t border-gray-50 flex-1 flex flex-col justify-between">
                <p className="text-xs text-gray-600 line-clamp-2 leading-tight h-8">{product.name}</p>
                <p className="text-sm font-bold text-[#c2214a] mt-2">${product.price.toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-10 text-gray-500 text-sm">{store.description}</div>
      )}
    </div>
  );
}