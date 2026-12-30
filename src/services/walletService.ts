import type {
  WalletBalance,
  RechargePayload,
  WithdrawPayload,
  WalletResponse,
} from "../types/wallet";

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

export type RechargeOption = {
  currency: string;
  networks: {
    network: string;
    depositAddress: string;
    qrCodeUrl: string;
  }[];
};

export const getWalletBalance = async (): Promise<WalletBalance> => {
  await delay(300);
  return {
    accountBalance: 63880.04,
    availableBalance: 63880.04,
  };
};

export const getRechargeOptions = async (): Promise<RechargeOption[]> => {
  await delay(300);
  return [
    {
      currency: "USDT",
      networks: [
        {
          network: "TRC-20",
          depositAddress: "TGcEHH2UMZ3WmRxs1LPwX3JMDSxiYcyP8",
          qrCodeUrl:
            "https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=TGcEHH2UMZ3WmRxs1LPwX3JMDSxiYcyP8",
        },
        {
          network: "ERC-20",
          depositAddress: "0x8f3Cf7ad23Cd3CaDbD9735AFf958023239c6A063",
          qrCodeUrl:
            "https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=0x8f3Cf7ad23Cd3CaDbD9735AFf958023239c6A063",
        },
      ],
    },
    {
      currency: "BTC",
      networks: [
        {
          network: "BTC",
          depositAddress: "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh",
          qrCodeUrl:
            "https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh",
        },
      ],
    },
    {
      currency: "ETH",
      networks: [
        {
          network: "ERC-20",
          depositAddress: "0x8f3Cf7ad23Cd3CaDbD9735AFf958023239c6A063",
          qrCodeUrl:
            "https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=0x8f3Cf7ad23Cd3CaDbD9735AFf958023239c6A063",
        },
      ],
    },
  ];
};

export const getWithdrawMethods = async () => {
  await delay(300);
  return [
    { id: "usdt-trc20", currency: "USDT", network: "TRC-20" },
    { id: "usdt-erc20", currency: "USDT", network: "ERC-20" },
    { id: "btc-btc", currency: "BTC", network: "BTC" },
  ];
};

export const submitRecharge = async (
  payload: RechargePayload
): Promise<WalletResponse> => {
  await delay(600);
  if (!payload.amount || payload.amount <= 0) {
    return { success: false, message: "Invalid recharge amount" };
  }
  if (!payload.proofImage) {
    return { success: false, message: "Please upload recharge voucher" };
  }
  return { success: true, message: "Recharge request submitted successfully" };
};

export const submitWithdraw = async (
  payload: WithdrawPayload
): Promise<WalletResponse> => {
  await delay(600);
  if (!payload.address) {
    return { success: false, message: "Withdrawal address is required" };
  }
  if (!payload.amount || payload.amount <= 0) {
    return { success: false, message: "Invalid withdrawal amount" };
  }
  if (!payload.password) {
    return { success: false, message: "Withdrawal password is required" };
  }
  return { success: true, message: "Withdrawal request submitted successfully" };
};