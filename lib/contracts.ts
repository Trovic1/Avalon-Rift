export const CONTRACTS = {
  mockUSDC: "0x76491A6B6AAEB808fA0CE1A5041F4998244DE6F2",
  cashflowVault: "0xE8665936630608a077fF78204F45167A7F6b52A3",
  cashflowSchedule: "0x7f09A950FD3B011F5d9ABd15d1e775481f7F313C",
  cashflowShareNFT: "0x7C693ae7016bd786612430d654D82DC80114d041"
} as const;

export const mockUsdcAbi = [
  { type: "function", name: "balanceOf", stateMutability: "view", inputs: [{ name: "account", type: "address" }], outputs: [{ type: "uint256" }] },
  { type: "function", name: "allowance", stateMutability: "view", inputs: [{ name: "owner", type: "address" }, { name: "spender", type: "address" }], outputs: [{ type: "uint256" }] },
  { type: "function", name: "approve", stateMutability: "nonpayable", inputs: [{ name: "spender", type: "address" }, { name: "amount", type: "uint256" }], outputs: [{ type: "bool" }] }
] as const;

export const cashflowVaultAbi = [
  { type: "function", name: "totalAssets", stateMutability: "view", inputs: [], outputs: [{ type: "uint256" }] },
  { type: "function", name: "paymentAmount", stateMutability: "view", inputs: [], outputs: [{ type: "uint256" }] },
  { type: "function", name: "deposit", stateMutability: "nonpayable", inputs: [{ name: "assets", type: "uint256" }], outputs: [] },
  { type: "function", name: "withdraw", stateMutability: "nonpayable", inputs: [{ name: "assets", type: "uint256" }], outputs: [] }
] as const;

export const cashflowScheduleAbi = [
  { type: "function", name: "cadence", stateMutability: "view", inputs: [], outputs: [{ type: "uint256" }] },
  { type: "function", name: "createSchedule", stateMutability: "nonpayable", inputs: [{ name: "amount", type: "uint256" }, { name: "cadenceSeconds", type: "uint256" }], outputs: [] },
  { type: "function", name: "triggerPayment", stateMutability: "nonpayable", inputs: [], outputs: [] }
] as const;

export const cashflowShareNftAbi = [
  { type: "function", name: "balanceOf", stateMutability: "view", inputs: [{ name: "owner", type: "address" }], outputs: [{ type: "uint256" }] },
  { type: "function", name: "tokenOfOwnerByIndex", stateMutability: "view", inputs: [{ name: "owner", type: "address" }, { name: "index", type: "uint256" }], outputs: [{ type: "uint256" }] }
] as const;
