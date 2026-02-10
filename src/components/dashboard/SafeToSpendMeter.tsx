"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  RadialBarChart,
  RadialBar,
  ResponsiveContainer,
  PolarAngleAxis,
} from "recharts";
import {
  calculateSafeToSpend,
  getSafeToSpendColor,
} from "@/lib/calculations/safe-to-spend";
import { formatCurrency } from "@/lib/calculations/cashflow";

interface SafeToSpendMeterProps {
  discretionaryIncome: number;
  currentSpending?: number;
}

export function SafeToSpendMeter({
  discretionaryIncome,
  currentSpending = 0,
}: SafeToSpendMeterProps) {
  const metrics = calculateSafeToSpend(discretionaryIncome, currentSpending);
  const color = getSafeToSpendColor(metrics.status);

  const chartData = [
    {
      name: "Safe to Spend",
      value: metrics.percentage,
      fill: color,
    },
  ];

  const statusText = {
    healthy: "Healthy",
    warning: "Caution",
    critical: "Critical",
  }[metrics.status];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Safe to Spend</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center">
        <ResponsiveContainer width="100%" height={250}>
          <RadialBarChart
            cx="50%"
            cy="50%"
            innerRadius="60%"
            outerRadius="90%"
            barSize={20}
            data={chartData}
            startAngle={90}
            endAngle={-270}
          >
            <PolarAngleAxis
              type="number"
              domain={[0, 100]}
              angleAxisId={0}
              tick={false}
            />
            <RadialBar
              background
              dataKey="value"
              cornerRadius={10}
              fill={color}
            />
          </RadialBarChart>
        </ResponsiveContainer>
        <div className="text-center">
          <div className="text-4xl font-bold" style={{ color }}>
            {metrics.percentage.toFixed(0)}%
          </div>
          <div className="text-sm text-muted-foreground mt-1">{statusText}</div>
          <div className="text-xl font-semibold mt-2">
            {formatCurrency(metrics.amount)}
          </div>
          <div className="text-xs text-muted-foreground">
            Available to spend
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
