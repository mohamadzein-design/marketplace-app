import { useState, useEffect } from 'react';
//import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const [currentBanner, setCurrentBanner] = useState(0);

  // سلايدر الإعلانات (صورتين مع بعض)
  const banners = [
    [
      { id: 1, img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop', title: 'Linen Collection', sub: 'SHOP NOW' },
      { id: 2, img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop', title: 'SHOOT YOUR STYLE', sub: 'BREAK STAY WILD' }
    ],
    [
      { id: 3, img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop', title: 'Summer Sale', sub: 'UP TO 50% OFF' },
      { id: 4, img: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=800&auto=format&fit=crop', title: 'New Arrivals', sub: 'EXPLORE NOW' }
    ]
  ];

  // حركة تلقائية للبانر
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [banners.length]);

  // بيانات المنتجات الوهمية
  const hotProducts = [
    { id: 1, name: 'Saint Laurent Loulou Matelassé Small', price: '$3,933.81', img: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=400&auto=format&fit=crop' },
    { id: 2, name: 'Gucci Blondie Mini Shoulder Bag', price: '$4,259.98', img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=400&auto=format&fit=crop' },
    { id: 3, name: 'Bottega Veneta Medium Sardine Bag', price: '$4,274.15', img: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=400&auto=format&fit=crop' },
    { id: 4, name: 'Prada Logo Plaque Shoulder Bag', price: '$4,330.31', img: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=400&auto=format&fit=crop' },
    { id: 5, name: 'Fendi All-Over FF Motif', price: '$4,733.35', img: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=400&auto=format&fit=crop' },
    { id: 6, name: 'Dior Classic Handbag', price: '$5,100.00', img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=400&auto=format&fit=crop' },
  ];

  const newDiscoveries = [
    { id: 1, name: "Men's slim jeans", price: '$342.49', img: 'https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=400&auto=format&fit=crop' },
    { id: 2, name: "Jacket Men's Hooded Handsome", price: '$167.36', img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=400&auto=format&fit=crop' },
    { id: 3, name: 'Gianni Chiarini Dua Top Handle', price: '$186.01', img: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=400&auto=format&fit=crop' },
    { id: 4, name: 'Zanellato Small Postina Bag', price: '$708.76', img: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=400&auto=format&fit=crop' },
    { id: 5, name: 'New Thickened Winter Jacket', price: '$682.30', img: 'https://images.unsplash.com/photo-1544923246-77307dd654cb?q=80&w=400&auto=format&fit=crop' },
    { id: 6, name: 'Bottega Veneta Intrecciato Bag', price: '$2,342.70', img: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=400&auto=format&fit=crop' },
    { id: 7, name: 'Bottega Eyewear Aviator', price: '$452.41', img: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=400&auto=format&fit=crop' },
    { id: 8, name: 'Dolce & Gabbana Sunglasses', price: '$318.99', img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=400&auto=format&fit=crop' },
  ];

  return (
    <div className="space-y-8 pb-10">
      
      {/* 1. سلايدر الإعلانات */}
      <div className="relative w-full h-[300px] md:h-[400px] rounded-xl overflow-hidden bg-gray-200">
        {banners.map((bannerGroup, index) => (
          <div 
            key={index}
            className={"absolute inset-0 flex gap-4 transition-opacity duration-700 " + (currentBanner === index ? 'opacity-100 z-10' : 'opacity-0 z-0')}
          >
            {bannerGroup.map((banner) => (
              <div key={banner.id} className="w-1/2 h-full relative group cursor-pointer overflow-hidden rounded-xl">
                <img src={banner.img} alt={banner.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/20 flex flex-col justify-center items-center text-white">
                  <h2 className="text-2xl md:text-3xl font-bold mb-2 tracking-wider drop-shadow-lg">{banner.title}</h2>
                  <button className="border border-white px-4 py-1 text-sm hover:bg-white hover:text-black transition-colors">{banner.sub}</button>
                </div>
              </div>
            ))}
          </div>
        ))}
        
        {/* نقاط التحكم */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20">
          {banners.map((_, i) => (
            <div key={i} onClick={() => setCurrentBanner(i)} className={"h-1.5 cursor-pointer transition-all " + (currentBanner === i ? 'w-8 bg-[#1d8cf8]' : 'w-3 bg-white/50')}></div>
          ))}
        </div>
      </div>

      {/* 2. شريط الفلاتر */}
      <div className="flex overflow-x-auto whitespace-nowrap gap-6 text-sm text-gray-600 py-2 border-b border-gray-200">
        {['Lifestyle', 'Men Shoes', 'Women Shoes', 'Accessories', 'Men Clothing', 'Women Bags', 'Men Bags', 'Women Clothing', 'Girls', 'Boys', 'Global Purchase'].map((cat, i) => (
          <span key={i} className="hover:text-red-500 cursor-pointer">{cat}</span>
        ))}
      </div>

      {/* 3. قسم Hot Selling */}
      <section>
        <div className="flex justify-between items-end mb-4">
          <h2 className="text-2xl font-bold text-gray-800">Hot selling products</h2>
          <button className="text-[#1d8cf8] text-sm hover:underline flex items-center gap-1">View All <ArrowRight size={14} /></button>
        </div>
        
        <div className="flex overflow-x-auto gap-4 pb-4 snap-x hide-scrollbar">
          {hotProducts.map((product) => (
            <div key={product.id} className="min-w-[180px] md:min-w-[220px] bg-white rounded-lg shadow-sm border border-gray-100 group cursor-pointer snap-start flex flex-col">
              <div className="p-4 flex justify-center bg-white h-48">
                <img src={product.img} alt={product.name} className="h-full object-contain group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="p-3 border-t border-gray-50 flex-1 flex flex-col justify-between">
                <p className="text-xs text-gray-600 line-clamp-2 h-8">{product.name}</p>
                <p className="text-sm font-bold text-red-600 mt-2">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. قسم New Discoveries */}
      <section>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">New discoveries every day</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {newDiscoveries.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-sm border border-gray-100 group cursor-pointer flex flex-col">
              <div className="p-4 flex justify-center bg-white h-48">
                <img src={product.img} alt={product.name} className="h-full object-contain group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="p-3 border-t border-gray-50 flex-1 flex flex-col justify-between">
                <p className="text-xs text-gray-600 line-clamp-2 h-8">{product.name}</p>
                <p className="text-sm font-bold text-red-600 mt-2">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}