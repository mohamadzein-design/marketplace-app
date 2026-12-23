import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";

const STATS = [
  { value: "100", label: "Credit score" },
  { value: "0", label: "Today's Order" },
  { value: "154", label: "Cumulative order quantity" },
  { value: "0.00", label: "Today's total sales" },
  { value: "114858.01", label: "Total sales" },
  { value: "0", label: "Today's sales profit" },
  { value: "22971.73", label: "Sales Profit" },
  { value: "7410", label: "Number of followers" },
  { value: "63880.04", label: "Account Balance" },
];

const ShopDetails = () => {
  return (
    <div className="w-full">
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-xl md:text-2xl font-semibold text-slate-800 mb-4"
      >
        Shop Details
      </motion.h1>

      <div
        className="max-h-[620px] overflow-y-auto pr-2"
        style={{
          scrollbarWidth: "thin",
          scrollbarColor: "#8b5cf6 #f1f5f9",
        }}
      >
        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.06 } },
          }}
          className="space-y-4"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0 },
            }}
            className="bg-white border border-slate-100 rounded-xl shadow-sm p-4 md:p-5 flex flex-col sm:flex-row items-center sm:items-start gap-4"
          >
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden bg-slate-100 shrink-0 ring-2 ring-violet-100">
              <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=100&auto=format&fit=crop"
                alt="Ali Bilal"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-1.5 text-sm text-slate-700 text-center sm:text-left">
              <p>
                <span className="font-semibold">Store Name:</span> Ali Bilal
              </p>
              <p className="flex items-center justify-center sm:justify-start gap-1.5">
                <span className="font-semibold">Shop level:</span> ordinary
                <BadgeCheck size={16} className="text-amber-500" />
              </p>
              <p>
                <span className="font-semibold">Account Balance:</span> 63880.04
              </p>
              <p>
                <span className="font-semibold">Store Rating:</span> 5.0
              </p>
              <p>
                <span className="font-semibold">Quantity of products:</span> 356
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {STATS.map((s, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0 },
                }}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className="bg-white border border-slate-100 rounded-xl shadow-sm hover:shadow-md transition-shadow py-6 px-4 text-center"
              >
                <p className="text-lg md:text-xl font-bold text-slate-800">
                  {s.value}
                </p>
                <p className="text-xs md:text-sm text-slate-500 mt-1">
                  {s.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ShopDetails;