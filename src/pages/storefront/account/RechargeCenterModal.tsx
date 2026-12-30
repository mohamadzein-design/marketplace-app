import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Upload, Copy, Check } from "lucide-react";
import { getRechargeOptions, submitRecharge } from "../../../services/walletService";

type Props = {
  open: boolean;
  onClose: () => void;
};

const RechargeCenterModal = ({ open, onClose }: Props) => {
  const [options, setOptions] = useState<
    { currency: string; networks: { network: string; depositAddress: string; qrCodeUrl: string }[] }[]
  >([]);
  const [currency, setCurrency] = useState<string>("");
  const [network, setNetwork] = useState<string>("");
  const [amount, setAmount] = useState<string>("");
  const [proof, setProof] = useState<File | null>(null);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!open) return;
    getRechargeOptions().then((list) => {
      setOptions(list);
      if (list.length > 0) {
        setCurrency(list[0].currency);
        setNetwork(list[0].networks[0]?.network ?? "");
      }
    });
  }, [open]);

  useEffect(() => {
    if (!open) {
      setAmount("");
      setProof(null);
      setError("");
      setSuccess("");
      setCopied(false);
    }
  }, [open]);

  const currentCurrency = options.find((o) => o.currency === currency);
  const currentNetwork = currentCurrency?.networks.find((n) => n.network === network);

  const handleCurrencyChange = (cur: string) => {
    setCurrency(cur);
    const found = options.find((o) => o.currency === cur);
    setNetwork(found?.networks[0]?.network ?? "");
  };

  const handleCopy = async () => {
    if (!currentNetwork) return;
    await navigator.clipboard.writeText(currentNetwork.depositAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleSubmit = async () => {
    setError("");
    setSuccess("");
    if (!currentNetwork) return;
    setLoading(true);
    const res = await submitRecharge({
      methodId: currency,
      network,
      amount: Number(amount),
      proofImage: proof,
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
              <h2 className="text-lg font-semibold text-slate-800">Recharge Center</h2>
              <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm text-slate-700 mb-1">Recharge Methods</label>
                <select
                  value={currency}
                  onChange={(e) => handleCurrencyChange(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-violet-400"
                >
                  {options.map((o) => (
                    <option key={o.currency} value={o.currency}>
                      {o.currency}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-700 mb-1">
                  Please select the recharge network
                </label>
                <select
                  value={network}
                  onChange={(e) => setNetwork(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-violet-400"
                >
                  {currentCurrency?.networks.map((n) => (
                    <option key={n.network} value={n.network}>
                      {n.network}
                    </option>
                  ))}
                </select>
              </div>

              {currentNetwork && (
                <div className="flex items-center gap-3">
                  <img
                    src={currentNetwork.qrCodeUrl}
                    alt="QR"
                    className="w-24 h-24 border border-slate-200 rounded-md"
                  />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">Scan the QR code to recharge</p>
                    <p className="text-xs text-slate-700 break-all mt-1">
                      {currentNetwork.depositAddress}
                    </p>
                    <button
                      onClick={handleCopy}
                      className="text-xs text-violet-600 hover:underline mt-1 flex items-center gap-1"
                    >
                      {copied ? <Check size={12} /> : <Copy size={12} />}
                      Copy deposit address
                    </button>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm text-slate-700 mb-1">
                  Recharge amount({currency})
                </label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder={"Please enter the recharge amount(" + currency + ")"}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-violet-400"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-700 mb-1">
                  Amount received({currency})
                </label>
                <input
                  type="number"
                  value={amount}
                  readOnly
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md bg-slate-50 text-slate-500"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-700 mb-1">Upload recharge voucher</label>
                <label className="w-24 h-24 border border-dashed border-slate-300 rounded-md flex flex-col items-center justify-center cursor-pointer hover:border-violet-400 transition-colors">
                  <Upload size={18} className="text-slate-400" />
                  <span className="text-[10px] text-slate-500 mt-1">Upload</span>
                  <span className="text-[10px] text-slate-500">Credentials</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => setProof(e.target.files?.[0] ?? null)}
                  />
                </label>
                {proof && <p className="text-xs text-slate-500 mt-1 truncate">{proof.name}</p>}
              </div>

              {error && <p className="text-xs text-rose-600">{error}</p>}
              {success && <p className="text-xs text-emerald-600">{success}</p>}

              <motion.button
                whileTap={{ scale: 0.97 }}disabled={loading}
                onClick={handleSubmit}
                className="w-full py-2.5 text-sm font-medium text-white bg-violet-600 rounded-md hover:bg-violet-700 transition-colors disabled:opacity-60"
              >
                {loading ? "Processing..." : "Confirm recharge"}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default RechargeCenterModal;