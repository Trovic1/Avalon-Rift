"use client";

import { useState } from "react";
import { parseUnits } from "viem";
import { useAccount, useWriteContract } from "wagmi";
import { CONTRACTS, cashflowScheduleAbi, cashflowVaultAbi, mockUsdcAbi } from "@/lib/contracts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function ActionPanel() {
  const { isConnected } = useAccount();
  const [amount, setAmount] = useState("100");
  const [cadence, setCadence] = useState("86400");
  const { writeContract, isPending } = useWriteContract();

  const parsedAmount = parseUnits(amount || "0", 6);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Input value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Amount in USDC" />
        <Input value={cadence} onChange={(e) => setCadence(e.target.value)} placeholder="Cadence seconds" />
        <div className="grid gap-2 sm:grid-cols-2">
          <Button
            disabled={!isConnected || isPending}
            onClick={() => writeContract({ address: CONTRACTS.mockUSDC, abi: mockUsdcAbi, functionName: "approve", args: [CONTRACTS.cashflowVault, parsedAmount] })}
          >
            Approve USDC
          </Button>
          <Button
            variant="secondary"
            disabled={!isConnected || isPending}
            onClick={() => writeContract({ address: CONTRACTS.cashflowVault, abi: cashflowVaultAbi, functionName: "deposit", args: [parsedAmount] })}
          >
            Deposit USDC
          </Button>
          <Button
            variant="secondary"
            disabled={!isConnected || isPending}
            onClick={() => writeContract({ address: CONTRACTS.cashflowVault, abi: cashflowVaultAbi, functionName: "withdraw", args: [parsedAmount] })}
          >
            Withdraw
          </Button>
          <Button
            variant="secondary"
            disabled={!isConnected || isPending}
            onClick={() =>
              writeContract({
                address: CONTRACTS.cashflowSchedule,
                abi: cashflowScheduleAbi,
                functionName: "createSchedule",
                args: [parsedAmount, BigInt(cadence || "0")]
              })
            }
          >
            Create Payment Schedule
          </Button>
          <Button
            className="sm:col-span-2"
            disabled={!isConnected || isPending}
            onClick={() => writeContract({ address: CONTRACTS.cashflowSchedule, abi: cashflowScheduleAbi, functionName: "triggerPayment" })}
          >
            Trigger Payment
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
