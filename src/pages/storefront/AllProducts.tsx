import { useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';

export default function AllProducts() {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const allProducts = [
    { id: 1, name: 'Saint Laurent Loulou Matelassé Small', price: '$3,933.81', img: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=400&auto=format&fit=crop' },
    { id: 2, name: 'Gucci Blondie Mini Shoulder Bag', price: '$4,259.98', img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=400&auto=format&fit=crop' },
    { id: 3, name: 'Bottega Veneta Medium Sardine Bag', price: '$4,274.15', img: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=400&auto=format&fit=crop' },
    { id: 4, name: 'Prada Logo Plaque Shoulder Bag', price: '$4,330.31', img: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=400&auto=format&fit=crop' },
    { id: 5, name: 'Fendi All-Over FF Motif', price: '$4,733.35', img: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=400&auto=format&fit=crop' },
    { id: 6, name: "Men's slim jeans", price: '$342.49', img: 'https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=400&auto=format&fit=crop' },
    { id: 7, name: "Jacket Men's Hooded Handsome", price: '$167.36', img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=400&auto=format&fit=crop' },
    { id: 8, name: 'Gianni Chiarini Dua Top Handle', price: '$186.01', img: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=400&auto=format&fit=crop' },
    { id: 9, name: 'Zanellato Small Postina Bag', price: '$708.76', img: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=400&auto=format&fit=crop' },
    { id: 10, name: 'New Thickened Winter Jacket', price: '$682.30', img: 'https://images.unsplash.com/photo-1544923246-77307dd654cb?q=80&w=400&auto=format&fit=crop' },
    { id: 11, name: 'Bottega Veneta Intrecciato Bag', price: '$2,342.70', img: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=400&auto=format&fit=crop' },
    { id: 12, name: 'Bottega Eyewear Aviator', price: '$452.41', img: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=400&auto=format&fit=crop' },
    { id: 13, name: 'Dolce & Gabbana Sunglasses', price: '$318.99', img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=400&auto=format&fit=crop' },
    { id: 14, name: 'Nike Air Max Premium', price: '$210.00', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=400&auto=format&fit=crop' },
    { id: 15, name: 'Apple Watch Series 9', price: '$450.00', img: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?q=80&w=400&auto=format&fit=crop' },
    { id: 16, name: 'Prada Re-Nylon Shoulder Bag', price: '$1,250.00', img: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=400&auto=format&fit=crop' },
    { id: 17, name: 'Gucci Ace Sneakers', price: '$690.00', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=400&auto=format&fit=crop' },
    { id: 18, name: 'Dior Saddle Bag', price: '$2,900.00', img: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=400&auto=format&fit=crop' },
    { id: 19, name: 'Burberry Check Scarf', price: '$420.00', img: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?q=80&w=400&auto=format&fit=crop' },
    { id: 20, name: 'Ray-Ban Classic Sunglasses', price: '$150.00', img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=400&auto=format&fit=crop' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-4 md:p-6">
      <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 md:mb-6">All Products</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
        {allProducts.map((product) => (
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
              <p className="text-xs md:text-sm font-bold text-[#c2214a] mt-1 md:mt-2">{product.price}</p>
              <button 
                onClick={(e) => { e.stopPropagation(); addToCart({ ...product, qty: 1, price: parseFloat(product.price.replace('$', '').replace(',', '')) }); }} 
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