import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Eye, EyeOff } from "lucide-react";
import type { WithdrawMethod } from "../../../types/wallet";
import { getWithdrawMethods, submitWithdraw } from "../../../services/walletService";

type Props = {
  open: boolean;
  onClose: () => void;
  availableBalance: number;
};

const WithdrawalCenterModal = ({ open, onClose, availableBalance }: Props) => {
  const [methods, setMethods] = useState<WithdrawMethod[]>([]);
  const [selectedId, setSelectedId] = useState<string>("");
  const [address, setAddress] = useState("");
  const [amount, setAmount] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!open) return;
    getWithdrawMethods().then((list) => {
      setMethods(list);
      if (list.length > 0) setSelectedId(list[0].id);
    });
  }, [open]);

  useEffect(() => {
    if (!open) {
      setAddress("");
      setAmount("");
      setPassword("");
      setError("");
      setSuccess("");
      setShowPass(false);
    }
  }, [open]);

  const selected = methods.find((m) => m.id === selectedId);

  const handleSubmit = async () => {
    setError("");
    setSuccess("");
    if (!selected) return;
    setLoading(true);
    const res = await submitWithdraw({
      methodId: selected.id,
      network: selected.network,
      address,
      amount: Number(amount),
      password,
    });
    setLoading(false);
    if (res.success) {
      setSuccess(res.message);
      setTimeout(() => onClose(), 1200);
    } else {
      setError(res.message);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl w-full max-w-md max-h-[90vh] overflow-y-auto p-5 shadow-xl"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-800">Withdrawal Center</h2>
              <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm text-slate-700 mb-1">Withdrawal Methods</label>
                <select
                  value={selectedId}
                  onChange={(e) => setSelectedId(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-violet-400"
                >
                  {methods.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.currency}-{m.network}
                    </option>
                  ))}
                </select>
              </div>

              {selected && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Currency</span>
                  <span className="text-slate-800">{selected.currency}</span>
                </div>
            )}
              {selected && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Chain Name</span>
                  <span className="text-xs px-2 py-1 border border-slate-200 rounded text-slate-700">
                    {selected.network}
                  </span>
                </div>
              )}

              <div>
                <label className="block text-sm text-slate-700 mb-1">* Withdrawal address:</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Please enter the withdrawal address"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-violet-400"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-700 mb-1">* Withdrawal amount:</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Please enter the withdrawal amount"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-violet-400"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-700 mb-1">* Withdrawal password:</label>
                <div className="relative">
                  <input
                    type={showPass ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Please enter the withdrawal password"
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-violet-400 pr-9"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((s) => !s)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <p className="text-xs text-slate-500">
                Available balance: ${availableBalance.toFixed(2)}
              </p>
              <p className="text-[11px] text-slate-400 leading-5">
                The credited amount will be settled according to the relevant fees charged by your receiving account or the real-time exchange rate. Your withdrawal will be credited within 24 hours, please wait patiently! If it is not credited within 24 hours, please contact online customer service.
              </p>

              {error && <p className="text-xs text-rose-600">{error}</p>}
              {success && <p className="text-xs text-emerald-600">{success}</p>}

              <motion.button
                whileTap={{ scale: 0.97 }}
                disabled={loading}
                onClick={handleSubmit}
                className="w-full py-2.5 text-sm font-medium text-white bg-violet-600 rounded-md hover:bg-violet-700 transition-colors disabled:opacity-60"
              >
                {loading ? "Processing..." : "Withdrawal"}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WithdrawalCenterModal;