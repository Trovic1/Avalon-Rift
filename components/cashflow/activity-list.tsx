import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const activities = [
  { type: "Deposit", amount: "250 USDC", status: "Confirmed", time: "2m ago" },
  { type: "Trigger Payment", amount: "110 USDC", status: "Pending", time: "8m ago" },
  { type: "Schedule Created", amount: "400 USDC", status: "Confirmed", time: "17m ago" }
];

export function ActivityList() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Transaction Activity</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {activities.map((activity) => (
          <div key={`${activity.type}-${activity.time}`} className="flex items-center justify-between rounded-xl border border-white/10 p-3">
            <div>
              <p className="font-medium">{activity.type}</p>
              <p className="text-sm text-muted-foreground">{activity.time}</p>
            </div>
            <div className="text-right">
              <p>{activity.amount}</p>
              <p className="text-sm text-muted-foreground">{activity.status}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
