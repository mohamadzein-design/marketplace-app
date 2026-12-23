import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Check, ChevronLeft, ChevronRight } from "lucide-react";

type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
};

const CATEGORIES = [
  "All",
  "Lifestyle",
  "Men Shoes",
  "Women Shoes",
  "Accessories",
  "Men Clothing",
  "Women Bags",
  "Men Bags",
  "Women Clothing",
  "Girls",
  "Boys",
];

const PRODUCTS: Product[] = [
  { id: 1, name: "Wrap-effect crepe mini dress", price: 415, category: "Women Clothing", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80" },
  { id: 2, name: "Wool-flannel blazer", price: 365, category: "Men Clothing", image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&q=80" },
  { id: 3, name: "Wool-blend slim-leg pants", price: 255, category: "Women Clothing", image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&q=80" },
  { id: 4, name: "Amoure 130 Bead Embellished", price: 320, category: "Women Shoes", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&q=80" },
  { id: 5, name: "Wool-blend jumpsuit", price: 185, category: "Women Clothing", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80" },
  { id: 6, name: "Wool-blend flared pants", price: 345, category: "Women Clothing", image: "https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?w=400&q=80" },
  { id: 7, name: "Wool-blend felt coat", price: 275, category: "Women Clothing", image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&q=80" },
  { id: 8, name: "Wool-blend blazer", price: 475, category: "Men Clothing", image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&q=80" },
  { id: 9, name: "Wool blazer", price: 465, category: "Men Clothing", image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=400&q=80" },
  { id: 10, name: "Wool and cashmere-blend felt blazer", price: 295, category: "Men Clothing", image: "https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?w=400&q=80" },
  { id: 11, name: "Varetta wool-blend dress", price: 460, category: "Women Clothing", image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&q=80" },
  { id: 12, name: "Tweed jacket", price: 265, category: "Women Clothing", image: "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=400&q=80" },
  { id: 13, name: "Treeca cropped textured-crepe suit", price: 420, category: "Women Clothing", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&q=80" },
  { id: 14, name: "Treeca cropped linen-blend slim-leg pants", price: 415, category: "Women Clothing", image: "https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?w=400&q=80" },
  { id: 15, name: "Tie-detailed cotton-blend poplin top", price: 250, category: "Women Clothing", image: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=400&q=80" },
  { id: 16, name: "Terena linen-blend straight-leg pants", price: 350, category: "Women Clothing", image: "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&q=80" },
];

const ITEMS_PER_PAGE = 12;

const WholesaleManagement = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [appliedMin, setAppliedMin] = useState<number | null>(null);
  const [appliedMax, setAppliedMax] = useState<number | null>(null);
  const [page, setPage] = useState<number>(1);
  const [addedIds, setAddedIds] = useState<number[]>([]);

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const catOk = activeCategory === "All" || p.category === activeCategory;
      const minOk = appliedMin === null || p.price >= appliedMin;
      const maxOk = appliedMax === null || p.price <= appliedMax;
      return catOk && minOk && maxOk;
    });
  }, [activeCategory, appliedMin, appliedMax]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const handleApplyFilter = () => {
    setAppliedMin(minPrice ? Number(minPrice) : null);
    setAppliedMax(maxPrice ? Number(maxPrice) : null);
    setPage(1);
  };

  const handleCategory = (cat: string) => {
    setActiveCategory(cat);
    setPage(1);
  };

  const toggleAdd = (id: number) => {
    setAddedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const pageNumbers = useMemo<(number | string)[]>(() => {
    const nums: (number | string)[] = [];
    if (totalPages <= 6) {
      for (let i = 1; i <= totalPages; i++) nums.push(i);
    } else {
      nums.push(1, 2, 3, 4, 5, "...", totalPages);
    }
    return nums;
  }, [totalPages]);

  return (
    <div className="w-full">
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-xl md:text-2xl font-semibold text-slate-800 mb-4"
      >
        Wholesale Management
      </motion.h1>

      <div className="relative flex items-center gap-5 overflow-x-auto border-b border-slate-200 mb-4">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategory(cat)}
            className={
              "relative pb-3 text-sm whitespace-nowrap transition-colors duration-200 " +
              (activeCategory === cat
                ? "text-violet-600 font-semibold"
                : "text-slate-600 hover:text-violet-600")
            }
          >
            {cat}
            {activeCategory === cat && (
              <motion.span
                layoutId="wholesale-tab-underline"
                className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-violet-600 rounded-full"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 mb-5">
        <input
          type="number"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          placeholder="Lowest Price"
          className="flex-1 px-4 py-2.5 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-violet-400 transition-colors"
        />
        <span className="hidden sm:block text-slate-400">-</span>
        <input
          type="number"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          placeholder="Highest Price"
          className="flex-1 px-4 py-2.5 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-violet-400 transition-colors"
        />
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleApplyFilter}
          className="px-6 py-2.5 text-sm font-medium text-white bg-violet-600 rounded-md hover:bg-violet-700 transition-colors"
        >
          filter
        </motion.button>
      </div>

      <div
        className="max-h-[560px] overflow-y-auto pr-2 mb-2"
        style={{
          scrollbarWidth: "thin",
          scrollbarColor: "#8b5cf6 #f1f5f9",
        }}
      >
        <motion.div
          key={activeCategory + safePage + String(appliedMin) + String(appliedMax)}
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.05 } },
          }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-3"
        >
          <AnimatePresence>
            {pageItems.map((p) => {const isAdded = addedIds.includes(p.id);
              return (
                <motion.div
                  key={p.id}
                  layout
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0 },
                  }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  whileHover={{ y: -3 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className="bg-white border border-slate-100 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="h-28 md:h-36 bg-slate-50 flex items-center justify-center overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="p-2">
                    <h3 className="text-[11px] md:text-xs text-slate-700 h-8 overflow-hidden leading-4">
                      {p.name}
                    </h3>
                    <div className="flex items-center justify-between mt-1.5">
                      <span className="text-xs md:text-sm font-semibold text-rose-700">
                        ${p.price.toFixed(2)}
                      </span>
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => toggleAdd(p.id)}
                        className={
                          "flex items-center justify-center w-7 h-7 md:w-8 md:h-8 rounded-md transition-colors duration-300 " +
                          (isAdded
                            ? "bg-emerald-500 text-white"
                            : "bg-violet-50 text-violet-600 hover:bg-violet-100")
                        }
                      >
                        {isAdded ? <Check size={15} /> : <ShoppingBag size={15} />}
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {pageItems.length === 0 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-slate-400 text-sm py-12"
        >
          No products found.
        </motion.p>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6 text-sm">
          <button
            disabled={safePage === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="flex items-center gap-1 text-slate-600 disabled:text-slate-300 hover:text-violet-600 transition-colors"
          >
            <ChevronLeft size={16} /> Previous page
          </button>

          <div className="flex items-center gap-1 md:gap-2">
            {pageNumbers.map((n, idx) =>
              typeof n === "number" ? (
                <motion.button
                  key={idx}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setPage(n)}
                  className={
                    "w-7 h-7 md:w-8 md:h-8 rounded-md text-xs md:text-sm transition-colors " +
                    (n === safePage
                      ? "bg-violet-600 text-white"
                      : "text-slate-600 hover:bg-violet-50 hover:text-violet-600")
                  }
                >
                  {n}
                </motion.button>
              ) : (
                <span key={idx} className="text-slate-400 px-1">
                  {n}
                </span>
              )
            )}
          </div>
          <button
            disabled={safePage === totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="flex items-center gap-1 text-slate-600 disabled:text-slate-300 hover:text-violet-600 transition-colors"
          >
            Next Page <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
};

export default WholesaleManagement;