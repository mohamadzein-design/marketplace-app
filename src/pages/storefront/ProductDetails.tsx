import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';
import { ArrowLeft, Minus, Plus, Store } from 'lucide-react';

const allProducts = [
  { id: 1, name: 'Saint Laurent Loulou Matelassé Small Shoulder Bag', price: 3933.81, category: 'Women Bags', img: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=600&auto=format&fit=crop', options: [{ type: 'color', values: ['White'] }], specs: 'Dimensions: Width: 23cm, Height: 17cm, Depth: 9.5cm, Strap: 56.5cm\n80% Calfskin Leather, 20% Brass\nMade in Italy' },
  { id: 2, name: 'Gucci Blondie Mini Shoulder Bag', price: 4259.98, category: 'Women Bags', img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=600&auto=format&fit=crop', options: [{ type: 'color', values: ['Black'] }], specs: 'Dimensions: Width: 20cm, Height: 15cm\n100% Leather' },
  { id: 3, name: 'Bottega Veneta Medium Sardine Bag', price: 4274.15, category: 'Women Bags', img: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=600&auto=format&fit=crop', options: [{ type: 'color', values: ['Orange'] }], specs: 'Intrecciato leather\nHandle height: 10cm' },
  { id: 4, name: 'Prada Logo Plaque Shoulder Bag', price: 4330.31, category: 'Women Bags', img: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=600&auto=format&fit=crop', options: [{ type: 'color', values: ['White','Pink'] }], specs: 'Nylon and leather\nAdjustable strap' },
  { id: 5, name: 'Fendi All-Over FF Motif', price: 4733.35, category: 'Women Bags', img: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=600&auto=format&fit=crop', options: [{ type: 'color', values: ['Pink'] }], specs: 'Canvas and leather\nFF motif' },
  { id: 6, name: "Men's slim jeans", price: 342.49, category: 'Men Clothing', img: 'https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=600&auto=format&fit=crop', options: [{ type: 'size', values: ['S','M','L','XL'] }, { type: 'color', values: ['Blue','Black'] }], specs: 'Slim fit\nCotton denim' },
  { id: 7, name: "Jacket Men's Hooded Handsome", price: 167.36, category: 'Men Clothing', img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=600&auto=format&fit=crop', options: [{ type: 'size', values: ['M','L','XL'] }, { type: 'color', values: ['Green','Black'] }], specs: 'Hooded jacket\nWater-resistant' },
  { id: 10, name: 'New Thickened Winter Jacket', price: 682.30, category: 'Men Clothing', img: 'https://images.unsplash.com/photo-1544923246-77307dd654cb?q=80&w=600&auto=format&fit=crop', options: [{ type: 'size', values: ['L','XL','XXL'] }, { type: 'color', values: ['Blue'] }], specs: 'Thickened winter jacket\nCotton blend' },
  { id: 12, name: 'Bottega Eyewear Aviator', price: 452.41, category: 'Accessories', img: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=600&auto=format&fit=crop', options: [], specs: 'Aviator frame\nUV protection' },
  { id: 13, name: 'Dolce & Gabbana Sunglasses', price: 318.99, category: 'Accessories', img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=600&auto=format&fit=crop', options: [], specs: 'Round frame\nUV protection' },
  { id: 15, name: 'Apple Watch Series 9', price: 450.00, category: 'Accessories', img: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?q=80&w=600&auto=format&fit=crop', options: [{ type: 'color', values: ['Black','Silver'] }], specs: 'GPS, 45mm\nAlways-on Retina display' },
  { id: 14, name: 'Nike Air Max Premium', price: 210.00, category: 'Men Shoes', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop', options: [{ type: 'size', values: ['40','41','42','43','44'] }, { type: 'color', values: ['Black','White'] }], specs: 'Air Max cushioning\nRubber outsole' },
  { id: 21, name: 'Adidas Ultraboost 22', price: 190.00, category: 'Men Shoes', img: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=600&auto=format&fit=crop', options: [{ type: 'size', values: ['40','41','42','43','44'] }, { type: 'color', values: ['Black'] }], specs: 'Boost midsole\nPrimeknit upper' },
  { id: 22, name: 'Nike Air Force 1 Women', price: 120.00, category: 'Women Shoes', img: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop', options: [{ type: 'size', values: ['36','37','38','39'] }, { type: 'color', values: ['White'] }], specs: 'Classic leather\nRubber sole' },
  { id: 23, name: 'Puma Classic Sneakers', price: 95.00, category: 'Women Shoes', img: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?q=80&w=600&auto=format&fit=crop', options: [{ type: 'size', values: ['36','37','38'] }, { type: 'color', values: ['White','Pink'] }], specs: 'Suede upper\nRubber sole' },
  { id: 24, name: 'Minimalist Desk Lamp', price: 45.00, category: 'Lifestyle', img: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=600&auto=format&fit=crop', options: [{ type: 'color', values: ['White','Black'] }], specs: 'LED desk lamp\nAdjustable brightness' },
  { id: 25, name: 'Ceramic Coffee Mug Set', price: 35.00, category: 'Lifestyle', img: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?q=80&w=600&auto=format&fit=crop', options: [], specs: 'Set of 4 mugs\nDishwasher safe' },
  { id: 26, name: 'Leather Messenger Bag', price: 350.00, category: 'Men Bags', img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600&auto=format&fit=crop', options: [{ type: 'color', values: ['Brown','Black'] }], specs: 'Full grain leather\nPadded shoulder strap' },
  { id: 27, name: 'Canvas Weekender Bag', price: 180.00, category: 'Men Bags', img: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?q=80&w=600&auto=format&fit=crop', options: [{ type: 'color', values: ['Beige'] }], specs: 'Heavy-duty canvas\nLeather trim' },
  { id: 28, name: 'Floral Summer Dress', price: 120.00, category: 'Women Clothing', img: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=600&auto=format&fit=crop', options: [{ type: 'size', values: ['S','M','L'] }, { type: 'color', values: ['Floral'] }], specs: 'V-neck\nBreathable fabric' },
  { id: 29, name: 'High Waist Denim Skirt', price: 85.00, category: 'Women Clothing', img: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=600&auto=format&fit=crop', options: [{ type: 'size', values: ['S','M','L','XL'] }, { type: 'color', values: ['Blue'] }], specs: 'High waist\nDenim' },
  { id: 30, name: 'Girls Pink Tutu Dress', price: 55.00, category: 'Girls', img: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?q=80&w=600&auto=format&fit=crop', options: [{ type: 'size', values: ['2-3Y','4-5Y','6-7Y'] }, { type: 'color', values: ['Pink'] }], specs: 'Tulle skirt\nSoft lining' },
  { id: 31, name: 'Girls Casual T-Shirt', price: 25.00, category: 'Girls', img: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?q=80&w=600&auto=format&fit=crop', options: [{ type: 'size', values: ['2-3Y','4-5Y'] }, { type: 'color', values: ['White','Yellow'] }], specs: 'Cotton crew neck' },
  { id: 32, name: 'Boys Sport Hoodie', price: 45.00, category: 'Boys', img: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?q=80&w=600&auto=format&fit=crop', options: [{ type: 'size', values: ['4-5Y','6-7Y','8-9Y'] }, { type: 'color', values: ['Blue','Grey'] }], specs: 'Fleece lined\nKangaroo pocket' },
  { id: 33, name: 'Boys Denim Jacket', price: 60.00, category: 'Boys', img: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?q=80&w=600&auto=format&fit=crop', options: [{ type: 'size', values: ['4-5Y','6-7Y'] }, { type: 'color', values: ['Blue'] }], specs: 'Classic denim\nButton front' },
  { id: 34, name: 'Smart Home Hub', price: 199.00, category: 'Global Purchase', img: 'https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=600&auto=format&fit=crop', options: [], specs: 'Wi-Fi & Bluetooth\nVoice assistant compatible' },
  { id: 35, name: 'Portable Bluetooth Speaker', price: 89.00, category: 'Global Purchase', img: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?q=80&w=600&auto=format&fit=crop', options: [{ type: 'color', values: ['Black','Blue'] }], specs: '12h battery\nWater resistant' },
];

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, isLoggedIn, setIsLoginOpen } = useCart();
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [qty, setQty] = useState(1);

  const product = allProducts.find(p => p.id === Number(id));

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

      {/* الجزء العلوي (3 أعمدة) */}
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* الصورة */}
        <div className="w-full lg:w-1/3 bg-gray-50 rounded-xl p-4 flex items-center justify-center h-80 md:h-[400px]">
          <img src={product.img} alt={product.name} className="h-full object-contain rounded" />
        </div>

        {/* التفاصيل */}
        <div className="w-full lg:w-1/3 flex flex-col">
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">{product.name}</h1>
          
          <p className="text-2xl font-bold text-[#c2214a] mb-2">${product.price.toFixed(2)}</p>

          <p className="text-xs text-gray-500 mb-4">
            Sales: 38805 &nbsp; Views: 215650
          </p>

          <button className="self-start bg-black text-white text-sm px-4 py-1.5 rounded mb-4">
            Specifications
          </button>

          {/* الخيارات الديناميكية */}
          {product.options.map(renderOption)}

          {/* الكمية */}
          <div className="flex items-center gap-2 mb-4">
            <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-2 py-1 border rounded"><Minus size={14} /></button>
            <span className="px-3 py-1 border rounded">{qty}</span>
            <button onClick={() => setQty(qty + 1)} className="px-2 py-1 border rounded"><Plus size={14} /></button>
            <span className="text-xs text-gray-500 ml-2">in stock: 43782</span>
          </div>
          {/* الأزرار */}
          <div className="flex gap-3">
            <button onClick={handleAddToCart} className="flex-1 bg-[#c2214a] hover:bg-red-800 text-white font-bold py-2.5 px-4 rounded transition-colors">
              add to the cart
            </button>
            <button onClick={handleBuyNow} className="flex-1 bg-[#c2214a] hover:bg-red-800 text-white font-bold py-2.5 px-4 rounded transition-colors">
              Buy it now
            </button>
          </div>
        </div>

        {/* المتجر والتقييمات */}
        <div className="w-full lg:w-1/3 border-t lg:border-t-0 lg:border-l border-gray-100 pt-6 lg:pt-0 lg:pl-8">
          <div className="flex items-center gap-2 mb-4">
            <Store size={24} className="text-gray-700" />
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
            <button onClick={() => alert('Store page soon!')} className="flex-1 bg-[#c2214a] hover:bg-red-800 text-white text-sm py-2 rounded">Visit the store</button>
            <button onClick={() => alert('Chat opened!')} className="flex-1 bg-[#c2214a] hover:bg-red-800 text-white text-sm py-2 rounded">Consult</button>
          </div>
        </div>
      </div>

      {/* جدول المقاسات (Size Chart) */}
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

      {/* Prevention */}
      <div className="mt-8 text-xs md:text-sm text-gray-600 space-y-2">
        <p>1. Asian sizes are 1 to 2 sizes smaller than European and American people. Choose the larger size if your size between two sizes. Please allow 2-3cm differences due to manual measurement.</p>
        <p>2. Please check the size chart carefully before you buy the item, if you don't know how to choose size, please contact our customer service.</p>
        <p>3. As you know, the different computers display colors differently, the color of the actual item may vary slightly from the following images.</p>
      </div>
      {/* Product information */}
      <div className="mt-8 text-xs md:text-sm text-gray-600">
        <h2 className="text-lg font-bold text-gray-800 mb-2">Product information:</h2>
        <p className="whitespace-pre-line">{product.specs}</p>
      </div>

{/* You may also like */}
<div className="mt-12 mb-6 h-1 bg-violet-400 rounded opacity-90"></div>

<div className="mt-12">
  <h2 className="text-lg font-bold text-gray-800 mb-4">You may also like</h2>
  <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
    {allProducts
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