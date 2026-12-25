import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useCart } from './CartContext';
import { products } from '../../data/products';

export default function Home() {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [searchParams] = useSearchParams();
  const [currentBanner, setCurrentBanner] = useState(0);

  const categoryFromUrl = searchParams.get('category') || 'All';
  const searchFromUrl = searchParams.get('search') || '';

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

  const filteredProducts = products.filter(product => {
    const matchesCategory = categoryFromUrl === 'All' || product.category === categoryFromUrl;
    const matchesSearch = product.name.toLowerCase().includes(searchFromUrl.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const hotProducts = filteredProducts.slice(0, 5);
  const newDiscoveries = filteredProducts.slice(5);

  return (
    <div className="space-y-6 md:space-y-10 pb-16">
      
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

      <div className="flex justify-start md:justify-between items-center overflow-x-auto whitespace-nowrap gap-3 md:gap-6 py-2 px-1 md:px-2 hide-scrollbar">
        {categoriesNav.map((cat, i) => (
          <div 
            key={i} 
            onClick={() => {
              const newCat = cat.name === categoryFromUrl ? 'All' : cat.name;
              navigate('/store?category=' + encodeURIComponent(newCat));
            }}
            className="flex flex-col items-center cursor-pointer group"
          >
            <div className={"w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center text-xl md:text-2xl mb-1 md:mb-2 transition-all shadow-sm border " + (categoryFromUrl === cat.name ? 'bg-violet-600 text-white border-violet-600' : 'bg-gray-100 group-hover:bg-violet-50 group-hover:-translate-y-1 border-gray-200')}>
              {cat.icon}
            </div>
            <span className={"text-[10px] md:text-xs font-medium text-center w-14 md:w-16 leading-tight " + (categoryFromUrl === cat.name ? 'text-violet-600 font-bold' : 'text-gray-600 group-hover:text-violet-600')}>{cat.name}</span>
          </div>
        ))}
      </div>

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
      </section>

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
      </section>
    </div>
  );
}
            