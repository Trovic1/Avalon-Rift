"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function NftSection({ tokenIds }: { tokenIds: string[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Cashflow Share NFTs</CardTitle>
      </CardHeader>
      <CardContent>
        {tokenIds.length === 0 ? (
          <p className="text-sm text-muted-foreground">No receipt NFTs found for this wallet.</p>
        ) : (
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {tokenIds.map((id, idx) => (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 p-4"
              >
                <p className="text-xs text-muted-foreground">Receipt NFT</p>
                <p className="mt-2 text-2xl font-bold">#{id}</p>
                <p className="mt-2 text-sm text-muted-foreground">Cashflow entitlement represented on-chain.</p>
              </motion.div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
