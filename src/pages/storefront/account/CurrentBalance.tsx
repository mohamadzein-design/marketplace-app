import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { WalletBalance } from "../../../types/wallet";
import { getWalletBalance } from "../../../services/walletService";
import RechargeCenterModal from "./RechargeCenterModal";
import WithdrawalCenterModal from "./WithdrawalCenterModal";

const CurrentBalance = () => {
  const [balance, setBalance] = useState<WalletBalance | null>(null);
  const [rechargeOpen, setRechargeOpen] = useState(false);
  const [withdrawOpen, setWithdrawOpen] = useState(false);

  useEffect(() => {
    getWalletBalance().then(setBalance);
  }, []);

  return (
    <div className="w-full">
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-xl md:text-2xl font-semibold text-slate-800 mb-4"
      >
        My Balance
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-white border border-slate-100 rounded-xl shadow-sm p-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <p className="text-sm text-slate-600">Account Balance</p>
            <p className="text-xl font-semibold text-slate-800 mt-1">
              {balance ? balance.accountBalance.toFixed(2) : "..."}
            </p>
          </div>
          <div>
            <p className="text-sm text-slate-600">Available balance</p>
            <p className="text-xl font-semibold text-slate-800 mt-1">
              {balance ? balance.availableBalance.toFixed(2) : "..."}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-5">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setRechargeOpen(true)}
            className="px-6 py-2 text-sm font-medium text-white bg-violet-600 rounded-md hover:bg-violet-700 transition-colors"
          >
            top up
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setWithdrawOpen(true)}
            className="px-6 py-2 text-sm font-medium text-violet-600 border border-violet-600 rounded-md hover:bg-violet-50 transition-colors"
          >
            Withdrawal
          </motion.button>
        </div>
      </motion.div>

      <RechargeCenterModal open={rechargeOpen} onClose={() => setRechargeOpen(false)} />
      <WithdrawalCenterModal
        open={withdrawOpen}
        onClose={() => setWithdrawOpen(false)}
        availableBalance={balance?.availableBalance ?? 0}
      />
    </div>
  );
};

export default CurrentBalance;