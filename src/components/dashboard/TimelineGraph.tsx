"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { generateDailyTimeline } from "@/lib/calculations/daily-budget";
import { formatCurrency } from "@/lib/calculations/cashflow";

interface TimelineGraphProps {
  discretionaryIncome: number;
}

export function TimelineGraph({ discretionaryIncome }: TimelineGraphProps) {
  const timeline = generateDailyTimeline(discretionaryIncome);

  if (timeline.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Daily Budget Timeline</CardTitle>
        </CardHeader>
        <CardContent className="h-[300px] flex items-center justify-center">
          <p className="text-muted-foreground">No data available</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Daily Budget Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart
            data={timeline}
            margin={{ top: 10, right: 30, left: 0, bottom: 20 }}
          >
            <defs>
              <linearGradient id="colorMoneyLeft" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="day"
              label={{
                value: "Day of Month",
                position: "insideBottom",
                offset: -15,
              }}
            />
            <YAxis
              tickFormatter={(value) =>
                new Intl.NumberFormat("en-US", {
                  style: "currency",
                  currency: "USD",
                  notation: "compact",
                }).format(value)
              }
            />
            <Tooltip
              formatter={(value) => [
                formatCurrency(value as number),
                "Money Left",
              ]}
              labelFormatter={(label) => `Day ${label}`}
            />
            <Area
              type="monotone"
              dataKey="moneyLeft"
              stroke="#3b82f6"
              fillOpacity={1}
              fill="url(#colorMoneyLeft)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
