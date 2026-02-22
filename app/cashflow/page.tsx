"use client";

import { useMemo } from "react";
import { useAccount, useReadContract, useReadContracts } from "wagmi";
import { WalletBar } from "@/components/cashflow/wallet-bar";
import { MetricCards } from "@/components/cashflow/metric-cards";
import { ActionPanel } from "@/components/cashflow/action-panel";
import { Analytics } from "@/components/cashflow/analytics";
import { ActivityList } from "@/components/cashflow/activity-list";
import { NftSection } from "@/components/cashflow/nft-section";
import { CONTRACTS, cashflowScheduleAbi, cashflowShareNftAbi, cashflowVaultAbi, mockUsdcAbi } from "@/lib/contracts";
import { formatUnits } from "@/lib/utils";

export default function CashflowPage() {
  const { address } = useAccount();

  const vaultAssets = useReadContract({ address: CONTRACTS.cashflowVault, abi: cashflowVaultAbi, functionName: "totalAssets", query: { refetchInterval: 6000 } });
  const paymentAmount = useReadContract({ address: CONTRACTS.cashflowVault, abi: cashflowVaultAbi, functionName: "paymentAmount", query: { refetchInterval: 6000 } });
  const cadence = useReadContract({ address: CONTRACTS.cashflowSchedule, abi: cashflowScheduleAbi, functionName: "cadence", query: { refetchInterval: 6000 } });
  const userBalance = useReadContract({
    address: CONTRACTS.mockUSDC,
    abi: mockUsdcAbi,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
    query: { enabled: !!address, refetchInterval: 6000 }
  });

  const nftBalance = useReadContract({
    address: CONTRACTS.cashflowShareNFT,
    abi: cashflowShareNftAbi,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
    query: { enabled: !!address }
  });

  const nftCount = Number(nftBalance.data || 0n);
  const nftReads = useMemo(
    () =>
      address
        ? Array.from({ length: Math.min(nftCount, 10) }, (_, index) => ({
            address: CONTRACTS.cashflowShareNFT,
            abi: cashflowShareNftAbi,
            functionName: "tokenOfOwnerByIndex",
            args: [address, BigInt(index)] as const
          }))
        : [],
    [address, nftCount]
  );

  const nftTokens = useReadContracts({ contracts: nftReads, query: { enabled: nftReads.length > 0 } });

  const loading = vaultAssets.isLoading || paymentAmount.isLoading || userBalance.isLoading || cadence.isLoading;

  return (
    <main className="mx-auto max-w-7xl space-y-6 p-6">
      <h1 className="text-4xl font-bold tracking-tight">Avalon Rift Cashflow Dashboard</h1>
      <WalletBar />
      <MetricCards
        loading={loading}
        totalAssets={vaultAssets.data ? formatUnits(vaultAssets.data) : "0"}
        paymentAmount={paymentAmount.data ? formatUnits(paymentAmount.data) : "0"}
        userBalance={userBalance.data ? formatUnits(userBalance.data) : "0"}
        cadence={cadence.data ? cadence.data.toString() : "0"}
      />
      <div className="grid gap-4 xl:grid-cols-3">
        <div className="space-y-4 xl:col-span-2">
          <Analytics />
          <NftSection tokenIds={(nftTokens.data || []).map((item) => (item.result ? item.result.toString() : ""))} />
        </div>
        <div className="space-y-4">
          <ActionPanel />
          <ActivityList />
        </div>
      </div>
    </main>
  );
}
