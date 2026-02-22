"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from "recharts";

const growthData = [
  { day: "Mon", value: 12000 },
  { day: "Tue", value: 12500 },
  { day: "Wed", value: 13300 },
  { day: "Thu", value: 13900 },
  { day: "Fri", value: 14700 },
  { day: "Sat", value: 15220 }
];

const paymentData = [
  { day: "Mon", value: 1200 },
  { day: "Tue", value: 800 },
  { day: "Wed", value: 1300 },
  { day: "Thu", value: 940 },
  { day: "Fri", value: 1500 },
  { day: "Sat", value: 1100 }
];

export function Analytics() {
  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <ChartCard title="Vault Growth" data={growthData} color="#22d3ee" />
      <ChartCard title="Payment History" data={paymentData} color="#a78bfa" />
    </div>
  );
}

function ChartCard({ title, data, color }: { title: string; data: { day: string; value: number }[]; color: string }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id={`${title}-gradient`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.5} />
                <stop offset="95%" stopColor={color} stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff22" />
            <XAxis dataKey="day" stroke="#9ca3af" />
            <Tooltip
              contentStyle={{ background: "#111827", border: "1px solid #ffffff1a", borderRadius: 12 }}
              labelStyle={{ color: "#d1d5db" }}
            />
            <Area type="monotone" dataKey="value" stroke={color} fill={`url(#${title}-gradient)`} strokeWidth={2.5} />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
