import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';

export default function Home() {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [currentBanner, setCurrentBanner] = useState(0);

  const banners = [
    [
      { id: 1, img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop', title: 'Super Light Hydration', sub: 'SHOP NOW' },
      { id: 2, img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop', title: 'PICK PICK', sub: 'Premium Brands' }
    ],
    [
      { id: 3, img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop', title: 'Summer Sale', sub: 'UP TO 50% OFF' },
      { id: 4, img: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=800&auto=format&fit=crop', title: 'New Arrivals', sub: 'EXPLORE NOW' }
    ]
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [banners.length]);

  const categoriesNav = [
    { name: 'Lifestyle', icon: '🏠' },
    { name: 'Men Shoes', icon: '👞' },
    { name: 'Women Shoes', icon: '👠' },
    { name: 'Accessories', icon: '🕶️' },
    { name: 'Men Clothing', icon: '👕' },
    { name: 'Women Bags', icon: '👜' },
    { name: 'Men Bags', icon: '💼' },
    { name: 'Women Clothing', icon: '👗' },
    { name: 'Girls', icon: '👧' },
    { name: 'Boys', icon: '👦' },
    { name: 'Global Purchase', icon: '🌍' }
  ];

  const hotProducts = [
    { id: 1, name: 'Saint Laurent Loulou Matelassé Small', price: '$3,933.81', img: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=400&auto=format&fit=crop' },
    { id: 2, name: 'Gucci Blondie Mini Shoulder Bag', price: '$4,259.98', img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=400&auto=format&fit=crop' },
    { id: 3, name: 'Bottega Veneta Medium Sardine Bag', price: '$4,274.15', img: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=400&auto=format&fit=crop' },
    { id: 4, name: 'Prada Logo Plaque Shoulder Bag', price: '$4,330.31', img: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=400&auto=format&fit=crop' },
    { id: 5, name: 'Fendi All-Over FF Motif', price: '$4,733.35', img: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=400&auto=format&fit=crop' },
  ];

  const newDiscoveries = [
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
  ];

  return (
    <div className="space-y-6 md:space-y-10 pb-16">
      
      {/* 1. سلايدر الإعلانات */}
      <div className="relative w-full h-[180px] md:h-[350px] rounded-xl overflow-hidden bg-gray-200">
        {banners.map((bannerGroup, index) => (
          <div key={index} className={"absolute inset-0 flex transition-opacity duration-700 " + (currentBanner === index ? 'opacity-100 z-10' : 'opacity-0 z-0')}>
            {bannerGroup.map((banner, i) => (
              <div key={banner.id} className={"w-full md:w-1/2 h-full relative group cursor-pointer overflow-hidden md:rounded-xl " + (i === 0 ? 'block' : 'hidden md:block')}>
                <img src={banner.img} alt={banner.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/10 flex flex-col justify-center items-center text-white">
                  <h2 className="text-lg md:text-3xl font-bold mb-2 md:mb-3 drop-shadow-lg text-center px-2">{banner.title}</h2>
                  <button className="bg-white/20 backdrop-blur-sm border border-white px-3 md:px-4 py-1 md:py-1.5 text-[10px] md:text-sm font-medium hover:bg-white hover:text-black transition-colors rounded">{banner.sub}</button>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* 2. شريط التصنيفات */}
      <div className="flex justify-start md:justify-between items-center overflow-x-auto whitespace-nowrap gap-3 md:gap-6 py-2 px-1 md:px-2 hide-scrollbar">
        {categoriesNav.map((cat, i) => (
          <div key={i} className="flex flex-col items-center cursor-pointer group">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-gray-100 rounded-2xl flex items-center justify-center text-xl md:text-2xl mb-1 md:mb-2 group-hover:bg-violet-50 group-hover:-translate-y-1 transition-all shadow-sm border border-gray-200">
              {cat.icon}
            </div>
            <span className="text-[10px] md:text-xs font-medium text-gray-600 group-hover:text-violet-600 text-center w-14 md:w-16 leading-tight">{cat.name}</span>
          </div>
        ))}
      </div>

      {/* 3. Hot Selling */}
      <section>
        <div className="flex justify-between items-end mb-3 md:mb-4">
          <h2 className="text-lg md:text-2xl font-bold text-[#c2214a]">Hot selling products</h2>
          <button onClick={() => navigate('/store/products')} className="text-violet-600 text-xs md:text-sm hover:underline flex items-center gap-1 font-medium">View All <ArrowRight size={12} /></button>
        </div>
        
        <div className="flex overflow-x-auto gap-3 md:gap-4 pb-4 snap-x hide-scrollbar">
          {hotProducts.map((product) => (
            <div key={product.id} onClick={() => navigate('/store/product/' + product.id)} className="min-w-[130px] md:min-w-[200px] bg-white rounded-lg shadow-sm border border-gray-100 group cursor-pointer snap-start flex flex-col">
              <div className="p-2 flex justify-center bg-white h-32 md:h-40 overflow-hidden">
                <img src={product.img} alt={product.name} className="h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="p-2 md:p-3 border-t border-gray-50 flex-1 flex flex-col justify-between">
                <p className="text-[10px] md:text-xs text-gray-600 line-clamp-2 leading-tight">{product.name}</p>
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
      </section>

      {/* 4. New Discoveries */}
      <section>
        <h2 className="text-lg md:text-2xl font-bold text-[#c2214a] mb-3 md:mb-4">New discoveries every day</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
          {newDiscoveries.map((product) => (
            <div key={product.id} onClick={() => navigate('/store/product/' + product.id)} className="bg-white rounded-lg shadow-sm border border-gray-100 group cursor-pointer flex flex-col">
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
      </section>

    </div>
  );
}