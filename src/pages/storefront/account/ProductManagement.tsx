import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";

type StoreProduct = {
  id: number;
  name: string;
  purchasePrice: number;
  salesPrice: number;
  image: string;
};

const PRODUCTS: StoreProduct[] = [
  {
    id: 1,
    name: "Women's Small Country Style Tweed Long Sleeve Jacket",
    purchasePrice: 70.79,
    salesPrice: 88.49,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=200&q=80",
  },
  {
    id: 2,
    name: "Manu Atelier Logo Detailed Zip-Up Shoulder Bag",
    purchasePrice: 249.8,
    salesPrice: 312.25,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=200&q=80",
  },
  {
    id: 3,
    name: "New Style Men's Large Smart Vest In Winter",
    purchasePrice: 373.91,
    salesPrice: 467.39,
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=200&q=80",
  },
  {
    id: 4,
    name: "Balenciaga Bistro XS Basket Bag",
    purchasePrice: 1291.44,
    salesPrice: 1614.3,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=200&q=80",
  },
  {
    id: 5,
    name: "Chloé Kattie Small Shoulder Bag",
    purchasePrice: 1391.53,
    salesPrice: 1739.41,
    image: "https://images.unsplash.com/photo-1548863227-3af567fc3b27?w=200&q=80",
  },
  {
    id: 6,
    name: "Balenciaga Embossed Hourglass XS Handbag",
    purchasePrice: 3181.08,
    salesPrice: 3976.35,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=200&q=80",
  },
  {
    id: 7,
    name: "Oversized Wool Blend Coat Women",
    purchasePrice: 320.5,
    salesPrice: 400.62,
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=200&q=80",
  },
  {
    id: 8,
    name: "Classic Leather Chelsea Boots Men",
    purchasePrice: 185.2,
    salesPrice: 231.5,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=200&q=80",
  },
  {
    id: 9,
    name: "Silk Blend Printed Midi Dress",
    purchasePrice: 210.0,
    salesPrice: 262.5,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=200&q=80",
  },
  {
    id: 10,
    name: "Minimalist Crossbody Bag Leather",
    purchasePrice: 540.75,
    salesPrice: 675.94,
    image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=200&q=80",
  },
  {
    id: 11,
    name: "Casual Linen Blend Blazer Men",
    purchasePrice: 295.0,
    salesPrice: 368.75,
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=200&q=80",
  },
  {
    id: 12,
    name: "Women's Pleated Knit Midi Skirt",
    purchasePrice: 120.4,
    salesPrice: 150.5,
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=200&q=80",
  },
];

const ProductManagement = () => {
  const [search, setSearch] = useState<string>("");
  const [appliedSearch, setAppliedSearch] = useState<string>("");

  const filtered = useMemo(() => {
    const q = appliedSearch.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter((p) => p.name.toLowerCase().includes(q));
  }, [appliedSearch]);

  const handleFilter = () => {
    setAppliedSearch(search);
  };

  return (
    <div className="w-full overflow-y-auto">
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-xl md:text-2xl font-semibold text-slate-800 mb-4"
      >
        Product Management
      </motion.h1>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 mb-5">
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleFilter()}
            placeholder="Please enter the product name"
            className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-violet-400 transition-colors"
          />
        </div>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleFilter}
          className="px-6 py-2.5 text-sm font-medium text-white bg-violet-600 rounded-md hover:bg-violet-700 transition-colors"
        >
          filter
        </motion.button>
      </div>

      <div
        className="max-h-[420px] overflow-y-auto pr-2 border border-slate-100 rounded-lg"
        style={{
          scrollbarWidth: "thin",
          scrollbarColor: "#8b5cf6 #f1f5f9",
        }}
      >
        <motion.div
          key={appliedSearch}
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.05 } },
          }}
          className="space-y-3 p-2"
        >
          <AnimatePresence>
            {filtered.map((p) => (
              <motion.div
                key={p.id}
                layout
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  show: { opacity: 1, y: 0 },
                }}
                exit={{ opacity: 0, scale: 0.97 }}
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className="bg-white border border-slate-100 rounded-lg shadow-sm hover:shadow-md transition-shadow p-3 flex items-center gap-3 md:gap-4"
              >
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-md overflow-hidden bg-slate-50 shrink-0">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-xs md:text-sm text-slate-800 font-medium truncate">
                    {p.name}
                  </h3>
                  <p className="text-xs md:text-sm text-slate-600 mt-1">
                    Purchase price: ${p.purchasePrice.toFixed(2)}
                  </p>
                  <p className="text-xs md:text-sm text-rose-700">
                    Sales Price: ${p.salesPrice.toFixed(2)}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {filtered.length === 0 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-slate-400 text-sm py-12"
        >
          No products found.
        </motion.p>
      )}
    </div>
  );
};

export default ProductManagement;