import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useCart } from './CartContext';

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

  const allProducts = [
    { id: 1, name: 'Saint Laurent Loulou Matelassé Small', price: '$3,933.81', category: 'Women Bags', img: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=400&auto=format&fit=crop' },
    { id: 2, name: 'Gucci Blondie Mini Shoulder Bag', price: '$4,259.98', category: 'Women Bags', img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=400&auto=format&fit=crop' },
    { id: 3, name: 'Bottega Veneta Medium Sardine Bag', price: '$4,274.15', category: 'Women Bags', img: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=400&auto=format&fit=crop' },
    { id: 4, name: 'Prada Logo Plaque Shoulder Bag', price: '$4,330.31', category: 'Women Bags', img: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=400&auto=format&fit=crop' },
    { id: 5, name: 'Fendi All-Over FF Motif', price: '$4,733.35', category: 'Women Bags', img: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=400&auto=format&fit=crop' },
    { id: 6, name: "Men's slim jeans", price: '$342.49', category: 'Men Clothing', img: 'https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=400&auto=format&fit=crop' },
    { id: 7, name: "Jacket Men's Hooded Handsome", price: '$167.36', category: 'Men Clothing', img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=400&auto=format&fit=crop' },
    { id: 10, name: 'New Thickened Winter Jacket', price: '$682.30', category: 'Men Clothing', img: 'https://images.unsplash.com/photo-1544923246-77307dd654cb?q=80&w=400&auto=format&fit=crop' },
    { id: 12, name: 'Bottega Eyewear Aviator', price: '$452.41', category: 'Accessories', img: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=400&auto=format&fit=crop' },
    { id: 13, name: 'Dolce & Gabbana Sunglasses', price: '$318.99', category: 'Accessories', img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=400&auto=format&fit=crop' },
    { id: 15, name: 'Apple Watch Series 9', price: '$450.00', category: 'Accessories', img: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?q=80&w=400&auto=format&fit=crop' },
    { id: 14, name: 'Nike Air Max Premium', price: '$210.00', category: 'Men Shoes', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=400&auto=format&fit=crop' },
    { id: 21, name: 'Adidas Ultraboost 22', price: '$190.00', category: 'Men Shoes', img: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=400&auto=format&fit=crop' },
    { id: 22, name: 'Nike Air Force 1 Women', price: '$120.00', category: 'Women Shoes', img: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=400&auto=format&fit=crop' },
    { id: 23, name: 'Puma Classic Sneakers', price: '$95.00', category: 'Women Shoes', img: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?q=80&w=400&auto=format&fit=crop' },
    { id: 24, name: 'Minimalist Desk Lamp', price: '$45.00', category: 'Lifestyle', img: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=400&auto=format&fit=crop' },
    { id: 25, name: 'Ceramic Coffee Mug Set', price: '$35.00', category: 'Lifestyle', img: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?q=80&w=400&auto=format&fit=crop' },
    { id: 26, name: 'Leather Messenger Bag', price: '$350.00', category: 'Men Bags', img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400&auto=format&fit=crop' },
    { id: 27, name: 'Canvas Weekender Bag', price: '$180.00', category: 'Men Bags', img: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?q=80&w=400&auto=format&fit=crop' },
    { id: 28, name: 'Floral Summer Dress', price: '$120.00', category: 'Women Clothing', img: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=400&auto=format&fit=crop' },
    { id: 29, name: 'High Waist Denim Skirt', price: '$85.00', category: 'Women Clothing', img: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=400&auto=format&fit=crop' },
    { id: 30, name: 'Girls Pink Tutu Dress', price: '$55.00', category: 'Girls', img: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?q=80&w=400&auto=format&fit=crop' },
    { id: 31, name: 'Girls Casual T-Shirt', price: '$25.00', category: 'Girls', img: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?q=80&w=400&auto=format&fit=crop' },
    { id: 32, name: 'Boys Sport Hoodie', price: '$45.00', category: 'Boys', img: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?q=80&w=400&auto=format&fit=crop' },
    { id: 33, name: 'Boys Denim Jacket', price: '$60.00', category: 'Boys', img: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?q=80&w=400&auto=format&fit=crop' },
    { id: 34, name: 'Smart Home Hub', price: '$199.00', category: 'Global Purchase', img: 'https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=400&auto=format&fit=crop' },
    { id: 35, name: 'Portable Bluetooth Speaker', price: '$89.00', category: 'Global Purchase', img: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?q=80&w=400&auto=format&fit=crop' },
  ];

  const filteredProducts = allProducts.filter(product => {
    const matchesCategory = categoryFromUrl === 'All' || product.category === categoryFromUrl;
    const matchesSearch = product.name.toLowerCase().includes(searchFromUrl.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const hotProducts = filteredProducts.slice(0, 5);
  const newDiscoveries = filteredProducts.slice(5);

  return (
    <div className="space-y-6 md:space-y-10 pb-16">
      <div className="relative w-full h-[180px] md:h-[350px] rounded-xl overflow-hidden bg-gray-200">
        {banners.map((bannerGroup, index) => (<div key={index} className={"absolute inset-0 flex transition-opacity duration-700 " + (currentBanner === index ? 'opacity-100 z-10' : 'opacity-0 z-0')}>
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