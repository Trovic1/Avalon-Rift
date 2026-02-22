"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

interface MetricCardsProps {
  loading: boolean;
  totalAssets: string;
  paymentAmount: string;
  userBalance: string;
  cadence: string;
}

const items = [
  { key: "totalAssets", label: "Vault Total Assets", suffix: "USDC" },
  { key: "paymentAmount", label: "Payment Amount", suffix: "USDC" },
  { key: "userBalance", label: "User Balance", suffix: "USDC" },
  { key: "cadence", label: "Cadence", suffix: "seconds" }
] as const;

export function MetricCards(props: MetricCardsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <Card key={item.key} className="transition hover:-translate-y-0.5">
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground">{item.label}</CardTitle>
          </CardHeader>
          <CardContent>
            {props.loading ? (
              <Skeleton className="h-8 w-24" />
            ) : (
              <p className="text-3xl font-semibold">
                {props[item.key]} <span className="text-sm text-muted-foreground">{item.suffix}</span>
              </p>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
