import { motion } from "framer-motion";

const MyConsultations = () => {
  return (
    <div className="w-full">
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-xl md:text-2xl font-semibold text-slate-800 mb-4"
      >
        My Consultations
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col items-center justify-center py-16 md:py-24 text-slate-400"
      >
        <div className="relative w-28 h-28 flex items-center justify-center mb-4">
          <div className="absolute inset-0 rounded-xl border-2 border-dashed border-slate-200 rotate-6" />
          <div className="absolute inset-0 rounded-xl border-2 border-dashed border-slate-200 -rotate-6" />
          <div className="relative w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center">
            <span className="text-2xl text-slate-400 font-light">+</span>
          </div>
        </div>
        <p className="text-sm md:text-base text-slate-500">No data yet</p>
      </motion.div>
    </div>
  );
};

export default MyConsultations;