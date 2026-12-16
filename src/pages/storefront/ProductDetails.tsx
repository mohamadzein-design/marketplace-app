import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';
import { ArrowLeft, Star, ShoppingCart, Heart, Share2 } from 'lucide-react';

// نفس المنتجات (عشان نلاقي المنتج حسب الـ id)
const allProducts = [
  { id: 1, name: 'Saint Laurent Loulou Matelassé Small', price: 3933.81, img: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=600&auto=format&fit=crop', category: 'Women Bags' },
  { id: 2, name: 'Gucci Blondie Mini Shoulder Bag', price: 4259.98, img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=600&auto=format&fit=crop', category: 'Women Bags' },
  { id: 3, name: 'Bottega Veneta Medium Sardine Bag', price: 4274.15, img: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=600&auto=format&fit=crop', category: 'Women Bags' },
  { id: 4, name: 'Prada Logo Plaque Shoulder Bag', price: 4330.31, img: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=600&auto=format&fit=crop', category: 'Women Bags' },
  { id: 5, name: 'Fendi All-Over FF Motif', price: 4733.35, img: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=600&auto=format&fit=crop', category: 'Women Bags' },
  { id: 6, name: "Men's slim jeans", price: 342.49, img: 'https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=600&auto=format&fit=crop', category: 'Men Clothing' },
  { id: 7, name: "Jacket Men's Hooded Handsome", price: 167.36, img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=600&auto=format&fit=crop', category: 'Men Clothing' },
  { id: 8, name: 'Gianni Chiarini Dua Top Handle', price: 186.01, img: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=600&auto=format&fit=crop', category: 'Women Bags' },
  { id: 9, name: 'Zanellato Small Postina Bag', price: 708.76, img: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=600&auto=format&fit=crop', category: 'Women Bags' },
  { id: 10, name: 'New Thickened Winter Jacket', price: 682.30, img: 'https://images.unsplash.com/photo-1544923246-77307dd654cb?q=80&w=600&auto=format&fit=crop', category: 'Men Clothing' },
  { id: 11, name: 'Bottega Veneta Intrecciato Bag', price: 2342.70, img: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=600&auto=format&fit=crop', category: 'Women Bags' },
  { id: 12, name: 'Bottega Eyewear Aviator', price: 452.41, img: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=600&auto=format&fit=crop', category: 'Accessories' },
  { id: 13, name: 'Dolce & Gabbana Sunglasses', price: 318.99, img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=600&auto=format&fit=crop', category: 'Accessories' },
  { id: 14, name: 'Nike Air Max Premium', price: 210.00, img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop', category: 'Men Shoes' },
  { id: 15, name: 'Apple Watch Series 9', price: 450.00, img: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?q=80&w=600&auto=format&fit=crop', category: 'Accessories' },
];

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('Black');

  const product = allProducts.find(p => p.id === Number(id));

  if (!product) {
    return (
      <div className="p-10 text-center">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <button onClick={() => navigate('/store')} className="mt-4 bg-violet-600 text-white px-6 py-2 rounded-lg">Go Back</button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-4 md:p-8 max-w-6xl mx-auto">
      
      {/* زر الرجوع */}
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-600 hover:text-violet-600 mb-6">
        <ArrowLeft size={20} /> Back
      </button>
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* صورة المنتج */}
        <div className="w-full md:w-1/2 bg-gray-50 rounded-xl p-4 flex items-center justify-center h-80 md:h-[450px]">
          <img src={product.img} alt={product.name} className="h-full object-contain rounded" />
        </div>

        {/* التفاصيل */}
        <div className="w-full md:w-1/2 flex flex-col">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">{product.name}</h1>
          
          <div className="flex items-center gap-2 mb-4">
            <div className="flex text-yellow-400">
              <Star size={18} fill="currentColor" />
              <Star size={18} fill="currentColor" />
              <Star size={18} fill="currentColor" />
              <Star size={18} fill="currentColor" />
              <Star size={18} />
            </div>
            <span className="text-sm text-gray-500">(4.5)</span>
          </div>

          <p className="text-2xl md:text-3xl font-bold text-[#c2214a] mb-6">${product.price.toFixed(2)}</p>

          <p className="text-sm text-gray-500 mb-6">
            Category: <span className="font-semibold text-gray-700">{product.category}</span>
          </p>

          {/* الاختيارات (وهمية) */}
          <div className="mb-6">
            <p className="text-sm font-bold text-gray-700 mb-2">Size:</p>
            <div className="flex gap-2">
              {['S', 'M', 'L', 'XL'].map((size) => (
                <button 
                  key={size} 
                  onClick={() => setSelectedSize(size)}
                  className={"px-4 py-2 border rounded text-sm " + (selectedSize === size ? 'bg-violet-600 text-white border-violet-600' : 'bg-white text-gray-700 border-gray-300')}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <p className="text-sm font-bold text-gray-700 mb-2">Color:</p>
            <div className="flex gap-2">
              {['Black', 'White', 'Blue'].map((color) => (
                <button 
                  key={color} 
                  onClick={() => setSelectedColor(color)}
                  className={"px-4 py-2 border rounded text-sm " + (selectedColor === color ? 'bg-violet-600 text-white border-violet-600' : 'bg-white text-gray-700 border-gray-300')}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* أزرار الإضافة والشراء */}
          <div className="flex gap-3 mt-auto">
            <button 
              onClick={() => addToCart({ ...product, qty: 1 })} 
              className="flex-1 bg-violet-600 hover:bg-violet-700 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
            >
              <ShoppingCart size={20} /> Add to Cart
            </button>
            <button className="flex-1 bg-[#c2214a] hover:bg-red-800 text-white font-bold py-3 px-4 rounded-lg transition-colors">
              Buy it now
            </button>
          </div>

          {/* أزرار إضافية */}
          <div className="flex gap-4 mt-4 text-gray-500">
            <button className="flex items-center gap-1 text-sm hover:text-violet-600"><Heart size={18} /> Wishlist</button>
            <button className="flex items-center gap-1 text-sm hover:text-violet-600"><Share2 size={18} /> Share</button>
          </div>

        </div>
      </div>
    </div>
  );
}