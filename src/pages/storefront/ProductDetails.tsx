import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';
import { products } from '../../data/products';
import { ArrowLeft } from 'lucide-react';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, isLoggedIn, setIsLoginOpen } = useCart();
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [qty, setQty] = useState(1);

  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return (
      <div className="p-10 text-center">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <button onClick={() => navigate('/store')} className="mt-4 bg-violet-600 text-white px-6 py-2 rounded-lg">Go Back</button>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (isLoggedIn) {
      addToCart({ ...product, qty });
    } else {
      setIsLoginOpen(true);
    }
  };

  const handleBuyNow = () => {
    if (isLoggedIn) {
      addToCart({ ...product, qty });
      navigate('/store/cart');
    } else {
      setIsLoginOpen(true);
    }
  };

  const renderOption = (option: { type: string; values: string[] }) => {
    const selected = selectedOptions[option.type];
    return (
      <div key={option.type} className="mb-4">
        <p className="text-sm font-bold text-gray-700 mb-2 capitalize">{option.type}</p>
        <div className="flex flex-wrap gap-2">
          {option.values.map((val) => (
            <button
              key={val}
              onClick={() => setSelectedOptions(prev => ({ ...prev, [option.type]: val }))}
              className={"px-4 py-2 border rounded text-sm transition-colors " + (selected === val ? 'bg-black text-white border-black' : 'bg-white text-gray-700 border-gray-300 hover:border-violet-500')}
            >
              {val}
            </button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-4 md:p-8 max-w-7xl mx-auto">
      
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-600 hover:text-violet-600 mb-6">
        <ArrowLeft size={20} /> Back
      </button>

      <div className="flex flex-col lg:flex-row gap-8">
        
        <div className="w-full lg:w-1/3 bg-gray-50 rounded-xl p-4 flex items-center justify-center h-80 md:h-[400px]">
          <img src={product.img} alt={product.name} className="h-full object-contain rounded" />
        </div>

        <div className="w-full lg:w-1/3 flex flex-col">
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">{product.name}</h1>
          
          <p className="text-2xl font-bold text-[#c2214a] mb-2">${product.price.toFixed(2)}</p>

          <p className="text-xs text-gray-500 mb-4">
            Sales: {product.sales} &nbsp; Views: {product.views}
          </p>

          <button className="self-start bg-black text-white text-sm px-4 py-1.5 rounded mb-4">
            Specifications
          </button>

          {product.options.map(renderOption)}

          <div className="flex items-center gap-2 mb-4">
            <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-2 py-1 border rounded">-</button>
            <span className="px-3 py-1 border rounded">{qty}</span>
            <button onClick={() => setQty(qty + 1)} className="px-2 py-1 border rounded">+</button>
            <span className="text-xs text-gray-500 ml-2">in stock: {product.stock}</span>
          </div>

          <div className="flex gap-3">
            <button onClick={handleAddToCart} className="flex-1 bg-[#c2214a] hover:bg-red-800 text-white font-bold py-2.5 px-4 rounded transition-colors">
              add to the cart
            </button>
            <button onClick={handleBuyNow} className="flex-1 bg-[#c2214a] hover:bg-red-800 text-white font-bold py-2.5 px-4 rounded transition-colors">
              Buy it now
            </button>
          </div>
        </div>
        <div className="w-full lg:w-1/3 border-t lg:border-t-0 lg:border-l border-gray-100 pt-6 lg:pt-0 lg:pl-8">
          <div className="flex items-center gap-2 mb-4">
            <h3 className="font-bold text-lg">Self-operated goods warehouse</h3>
          </div>
          
          <div className="space-y-3 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Shop Services</span>
              <div className="flex text-yellow-400">★★★★★</div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Logistics Services</span>
              <div className="flex text-yellow-400">★★★★★</div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Product quality</span>
              <div className="flex text-yellow-400">★★★★★</div>
            </div>
          </div>

          <div className="flex gap-2 mt-6">
            <button onClick={() => navigate('/store/store/' + product.storeId)} className="flex-1 bg-[#c2214a] hover:bg-red-800 text-white text-sm py-2 rounded">Visit the store</button>
            <button onClick={() => alert('Chat opened!')} className="flex-1 bg-[#c2214a] hover:bg-red-800 text-white text-sm py-2 rounded">Consult</button>
          </div>
        </div>
      </div>

      {product.category.includes('Clothing') && (
        <div className="mt-12 overflow-x-auto">
          <h2 className="text-lg font-bold mb-4">Size Information:</h2>
          <table className="w-full border-collapse border border-gray-300 text-xs md:text-sm">
            <thead className="bg-gray-200">
              <tr>
                <th className="border p-2">Asiatischen Größe</th>
                <th className="border p-2">Brust</th>
                <th className="border p-2">Schulter</th>
                <th className="border p-2">Hülse</th>
                <th className="border p-2">Länge</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['M','106cm | 41.7"','45.8cm | 18.0"','61.7cm | 24.2"','64cm | 25.2"'],
                ['L','110cm | 43.2"','47cm | 18.5"','62cm | 24.4"','66cm | 25.9"'],
                ['XL','114cm | 44.8"','48.2cm | 18.9"','63.3cm | 24.9"','68cm | 26.7"'],
              ].map((row, i) => (
                <tr key={i} className="text-center">
                  {row.map((cell, j) => <td key={j} className="border p-2">{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="mt-8 text-xs md:text-sm text-gray-600 space-y-2">
        <p>1. Asian sizes are 1 to 2 sizes smaller than European and American people. Choose the larger size if your size between two sizes. Please allow 2-3cm differences due to manual measurement.</p>
        <p>2. Please check the size chart carefully before you buy the item, if you don't know how to choose size, please contact our customer service.</p>
        <p>3. As you know, the different computers display colors differently, the color of the actual item may vary slightly from the following images.</p>
      </div>

      <div className="mt-8 text-xs md:text-sm text-gray-600">
        <h2 className="text-lg font-bold text-gray-800 mb-2">Product information:</h2>
        <p className="whitespace-pre-line">{product.specs}</p>
      </div>

      <div className="mt-12 mb-6 h-6 bg-violet-300 rounded opacity-60"></div>

      <div className="mt-8">
        <h2 className="text-lg font-bold text-gray-800 mb-4">You may also like</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {products
            .filter(p => p.id !== product.id && p.category === product.category)
            .slice(0, 5)
            .map((related) => (
              <div 
                key={related.id} 
                onClick={() => navigate('/store/product/' + related.id)} 
                className="bg-white rounded-lg shadow-sm border border-gray-100 group cursor-pointer flex flex-col"
              >
                <div className="p-2 flex justify-center bg-white h-32 md:h-40 overflow-hidden">
                  <img src={related.img} alt={related.name} className="h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-3 border-t border-gray-50 flex-1 flex flex-col justify-between">
                  <p className="text-xs text-gray-600 line-clamp-2 leading-tight h-8">{related.name}</p>
                  <p className="text-sm font-bold text-[#c2214a] mt-2">${related.price.toFixed(2)}</p>
                </div>
              </div>
            ))}
        </div>
      </div>

    </div>
  );
}