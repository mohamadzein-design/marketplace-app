export type WalletBalance = {
  accountBalance: number;
  availableBalance: number;
};

export type RechargeMethod = {
  id: string;
  currency: string;
  network: string;
  depositAddress: string;
  qrCodeUrl: string;
};

export type WithdrawMethod = {
  id: string;
  currency: string;
  network: string;
};

export type RechargePayload = {
  methodId: string;
  network: string;
  amount: number;
  proofImage: File | null;
};

export type WithdrawPayload = {
  methodId: string;
  network: string;
  address: string;
  amount: number;
  password: string;
};

export type WalletResponse<T = unknown> = {
  success: boolean;
  message: string;
  data?: T;
};