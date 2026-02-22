"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { avalancheFuji } from "wagmi/chains";
import { useAccount, useConnect, useDisconnect, useSwitchChain } from "wagmi";

export function WalletBar() {
  const { address, isConnected, chainId } = useAccount();
  const { connectors, connect } = useConnect();
  const { disconnect } = useDisconnect();
  const { switchChain } = useSwitchChain();

  return (
    <div className="glass flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
      <div>
        <p className="text-sm text-muted-foreground">Network</p>
        <div className="mt-1 flex items-center gap-2">
          <Badge className={chainId === avalancheFuji.id ? "border-emerald-400/40 text-emerald-300" : "border-amber-400/40 text-amber-300"}>
            {chainId === avalancheFuji.id ? "Fuji Connected" : "Wrong Network"}
          </Badge>
          {address && <span className="text-xs text-muted-foreground">{`${address.slice(0, 6)}...${address.slice(-4)}`}</span>}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {isConnected ? (
          <>
            {chainId !== avalancheFuji.id && (
              <Button variant="secondary" onClick={() => switchChain({ chainId: avalancheFuji.id })}>
                Switch to Fuji
              </Button>
            )}
            <Button variant="ghost" onClick={() => disconnect()}>
              Disconnect
            </Button>
          </>
        ) : (
          connectors.map((connector) => (
            <Button key={connector.uid} onClick={() => connect({ connector })}>
              Connect {connector.name}
            </Button>
          ))
        )}
      </div>
    </div>
  );
}
