import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

type OrderStatus = "delivery" | "receipt" | "completed" | "refund";

type StoreOrder = {
  id: number;
  name: string;
  image: string;
  lumpSum: number;
  salesProfit: number;
  wholesalePrice: number;
  actualPayment: number;
  qty: number;
  status: OrderStatus;
};

const TABS = [
  { key: "delivery", label: "Waiting for delivery" },
  { key: "receipt", label: "Waiting for receipt" },
  { key: "completed", label: "Completed" },
  { key: "refund", label: "Refund/After-sales" },
] as const;

const ORDERS: StoreOrder[] = [
  // Waiting for delivery
  {
    id: 1,
    name: "Korean Loose Plush Thickened Sweater Women",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=200&q=80",
    lumpSum: 305.24,
    salesProfit: 61.05,
    wholesalePrice: 244.19,
    actualPayment: 244.19,
    qty: 1,
    status: "delivery",
  },
  {
    id: 2,
    name: "Stella McCartney S-Wave Logo Plaque Foldover Shoulder Bag",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=200&q=80",
    lumpSum: 1229.61,
    salesProfit: 245.92,
    wholesalePrice: 983.69,
    actualPayment: 983.69,
    qty: 1,
    status: "delivery",
  },
  {
    id: 3,
    name: "New Leather Hollowed Out Daddy Shoes Lady",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=200&q=80",
    lumpSum: 489.28,
    salesProfit: 97.86,
    wholesalePrice: 391.42,
    actualPayment: 391.42,
    qty: 1,
    status: "delivery",
  },
  // Waiting for receipt
  {
    id: 4,
    name: "MCM Logo Plaque Small Himmel Shoulder Bag",
    image: "https://images.unsplash.com/photo-1548863227-3af567fc3b27?w=200&q=80",
    lumpSum: 891.8,
    salesProfit: 178.36,
    wholesalePrice: 713.44,
    actualPayment: 713.44,
    qty: 1,
    status: "receipt",
  },
  {
    id: 5,
    name: "Women's Korean Version Of The New Large Size Jean Suspenders",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=200&q=80",
    lumpSum: 191.06,
    salesProfit: 38.21,
    wholesalePrice: 152.85,
    actualPayment: 152.85,
    qty: 1,
    status: "receipt",
  },
  {
    id: 6,
    name: "Little Wild Cat Hooded Sweater Women's Te Bow",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=200&q=80",
    lumpSum: 250.0,
    salesProfit: 50.0,
    wholesalePrice: 200.0,
    actualPayment: 200.0,
    qty: 1,
    status: "receipt",
  },
  // Completed
  {
    id: 7,
    name: "Proenza Schouler Fold-Over Clutch Shoulder Bag",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=200&q=80",
    lumpSum: 991.01,
    salesProfit: 198.2,
    wholesalePrice: 792.81,
    actualPayment: 792.81,
    qty: 1,
    status: "completed",
  },
  {
    id: 8,
    name: "Striped Print Younger Skirt Suit Women",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=200&q=80",
    lumpSum: 470.34,
    salesProfit: 94.07,
    wholesalePrice: 376.27,
    actualPayment: 376.27,
    qty: 1,
    status: "completed",
  },
  {
    id: 9,
    name: "Winter coat female",
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=200&q=80",
    lumpSum: 350.0,
    salesProfit: 70.0,
    wholesalePrice: 280.0,
    actualPayment: 280.0,
    qty: 1,
    status: "completed",
  },
];

const ITEMS_PER_PAGE = 3;

const StoreOrders = () => {
  const [activeTab, setActiveTab] = useState<OrderStatus>("delivery");
  const [page, setPage] = useState<number>(1);

  const filtered = ORDERS.filter((o) => o.status === activeTab);
  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const handleTab = (key: OrderStatus) => {
    setActiveTab(key);
    setPage(1);
  };

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <div className="w-full">
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-xl md:text-2xl font-semibold text-slate-800 mb-4"
      >
        Store Orders
      </motion.h1>

      <div className="relative flex items-center justify-between gap-2 overflow-x-auto border-b border-slate-200 mb-4">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => handleTab(tab.key)}
            className={
              "relative flex-1 pb-3 text-xs md:text-sm whitespace-nowrap transition-colors duration-200 " +
              (activeTab === tab.key
                ? "text-violet-600 font-semibold"
                : "text-slate-600 hover:text-violet-600")
            }
          >
            {tab.label}
            {activeTab === tab.key && (
              <motion.span
                layoutId="store-orders-tab-underline"
                className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-violet-600 rounded-full"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-16 text-slate-400"
        >
          <div className="w-24 h-24 rounded-xl border-2 border-dashed border-slate-200 flex items-center justify-center mb-4">
            <span className="text-3xl text-slate-300">+</span>
          </div>
          <p className="text-sm">No data yet</p>
        </motion.div>
      ) : (
        <>
          <div
            className="max-h-[460px] overflow-y-auto pr-2"
            style={{
              scrollbarWidth: "thin",
              scrollbarColor: "#8b5cf6 #f1f5f9",
            }}
          >
            <motion.div
              key={activeTab + safePage}
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.06 } },
              }}
              className="space-y-3"
            >
              <AnimatePresence>
                {pageItems.map((o) => (
                  <motion.div
                    key={o.id}
                    layout
                    variants={{
                      hidden: { opacity: 0, y: 16 },
                      show: { opacity: 1, y: 0 },
                    }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    whileHover={{ y: -2 }}
                    transition={{ type: "spring", stiffness: 300, damping: 24 }}
                    className="bg-white border border-slate-100 rounded-lg shadow-sm hover:shadow-md transition-shadow p-3 flex flex-col md:flex-row md:items-center gap-3"
                  >
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <div className="w-16 h-16 md:w-20 md:h-20 rounded-md overflow-hidden bg-slate-50 shrink-0">
                        <img
                          src={o.image}
                          alt={o.name}
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-xs md:text-sm text-slate-800 font-medium">
                          {o.name}
                        </h3>
                        <p className="text-[11px] md:text-xs text-slate-500 mt-1">
                          Specifications:
                        </p>
                        <p className="text-[11px] md:text-xs text-rose-700">
                            lump sum: ${o.lumpSum.toFixed(2)} x{o.qty}
                        </p>
                        <p className="text-[11px] md:text-xs text-rose-700">
                          Sales Profit: ${o.salesProfit.toFixed(2)} x{o.qty}
                        </p>
                        <p className="text-[11px] md:text-xs text-rose-700">
                          Wholesale Price: ${o.wholesalePrice.toFixed(2)} x{o.qty}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col items-start md:items-end gap-1.5 shrink-0">
                      <p className="text-xs md:text-sm text-slate-700">
                        Actual payment:{" "}
                        <span className="font-semibold text-rose-700">
                          ${o.actualPayment.toFixed(2)}
                        </span>
                      </p>
                      {activeTab === "delivery" && (
                        <motion.button
                          whileTap={{ scale: 0.95 }}
                          className="px-4 py-1.5 text-xs md:text-sm text-white bg-sky-500 hover:bg-sky-600 rounded-full transition-colors"
                        >
                          Go to Shipment
                        </motion.button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-4 text-sm">
              <button
                disabled={safePage === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="flex items-center gap-1 text-slate-600 disabled:text-slate-300 hover:text-violet-600 transition-colors"
              >
                <ChevronLeft size={16} /> Previous page
              </button>

              <div className="flex items-center gap-1 md:gap-2">
                {pageNumbers.map((n) => (
                  <motion.button
                    key={n}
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
                ))}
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
        </>
      )}
    </div>
  );
};

export default StoreOrders;