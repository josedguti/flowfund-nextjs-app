export interface PieChartData {
  name: string;
  value: number;
  color: string;
}

export interface LineChartData {
  name: string;
  value: number;
  date: string;
}

export interface BarChartData {
  name: string;
  income: number;
  expenses: number;
  savings: number;
  net: number;
}
