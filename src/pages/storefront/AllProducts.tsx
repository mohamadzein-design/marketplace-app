import { useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';
import { products } from '../../data/products';

export default function AllProducts() {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-xl shadow-sm p-4 md:p-6">
      <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 md:mb-6">All Products</h1>
      
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
        {products.map((product) => (
          <div 
            key={product.id} 
            onClick={() => navigate('/store/product/' + product.id)} 
            className="bg-white rounded-lg shadow-sm border border-gray-100 group cursor-pointer flex flex-col"
          >
            <div className="p-2 flex justify-center bg-white h-32 md:h-40 overflow-hidden">
              <img src={product.img} alt={product.name} className="h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="p-2 md:p-3 border-t border-gray-50 flex-1 flex flex-col justify-between">
              <p className="text-[10px] md:text-xs text-gray-600 line-clamp-2 leading-tight h-6 md:h-8">{product.name}</p>
              <p className="text-xs md:text-sm font-bold text-[#c2214a] mt-1 md:mt-2">${product.price.toFixed(2)}</p>
              <button 
                onClick={(e) => { e.stopPropagation(); addToCart({ ...product, qty: 1 }); }} 
                className="mt-2 w-full bg-violet-600 text-white text-[10px] md:text-xs font-bold py-1 md:py-1.5 rounded hover:bg-violet-700 transition-colors"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
