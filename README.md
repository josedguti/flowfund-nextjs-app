# FlowFund - Budget & Cashflow Dashboard

A personal finance dashboard built with Next.js, TypeScript, and Tailwind CSS that helps you understand where your money goes and how much you can safely spend.

## Features

### Phase 1 & 2 - Complete ✅

- **Income Management**: Add multiple income sources with different frequencies (weekly, biweekly, monthly, annual)
- **Expense Tracking**: Track fixed and variable expenses across 10+ categories
- **Savings Goals**: Set and monitor progress toward multiple savings goals with priorities
- **Interactive Dashboards**:
  - Monthly cashflow summary cards (income, expenses, savings, discretionary)
  - Expense breakdown pie chart by category
  - Safe-to-spend meter with color-coded status
  - Daily budget timeline showing money left each day
  - Savings goal progress tracking
  - 6-month cashflow forecast
- **Data Persistence**: All data automatically saved to browser localStorage
- **Settings Page**: View, manage, and delete all your financial data

## Tech Stack

- **Next.js 16.1.6** - React framework with App Router
- **TypeScript** - Strict type safety
- **Tailwind CSS v4** - Utility-first styling
- **shadcn/ui** - Beautiful, accessible UI components
- **Recharts** - All chart visualizations
- **Zustand** - State management with persistence
- **React Hook Form + Zod** - Type-safe form validation
- **date-fns** - Date manipulation

## Getting Started

### Install Dependencies

```bash
yarn install
```

### Run Development Server

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

### Build for Production

```bash
yarn build
yarn start
```

## Project Structure

```
src/
├── app/
│   ├── page.tsx                    # Main dashboard
│   ├── settings/page.tsx           # Settings & data management
│   ├── layout.tsx                  # Root layout with metadata
│   └── globals.css                 # Global styles + shadcn CSS variables
├── components/
│   ├── ui/                         # shadcn components (auto-generated)
│   ├── dashboard/                  # Dashboard visualization components
│   │   ├── CashflowSummary.tsx     # Income/Expense/Net cards
│   │   ├── ExpensesPieChart.tsx    # Category breakdown pie chart
│   │   ├── SafeToSpendMeter.tsx    # Circular progress meter
│   │   ├── TimelineGraph.tsx       # Daily money-left line chart
│   │   ├── SavingsGoalRing.tsx     # Progress bars per goal
│   │   └── ForecastChart.tsx       # Multi-month projection
│   ├── forms/                      # Data entry forms
│   │   ├── IncomeForm.tsx          # Add income
│   │   ├── ExpenseForm.tsx         # Add expenses
│   │   └── SavingsGoalForm.tsx     # Add savings goals
│   └── shared/
│       └── EmptyState.tsx          # No data placeholders
├── lib/
│   ├── calculations/               # Pure calculation functions
│   │   ├── cashflow.ts             # Core monthly calculations
│   │   ├── daily-budget.ts         # Daily spending logic
│   │   ├── safe-to-spend.ts        # Safe spending threshold
│   │   ├── savings.ts              # Savings progress tracking
│   │   └── forecast.ts             # Multi-month projection
│   ├── store/                      # Zustand state management
│   │   ├── index.ts                # Main store with persistence
│   │   └── slices/                 # Store slices (income, expenses, savings, settings)
│   ├── validations/                # Zod schemas for forms
│   └── utils.ts                    # Utility functions (cn helper)
└── types/                          # TypeScript type definitions
    ├── index.ts                    # Main type exports
    ├── income.ts
    ├── expense.ts
    ├── savings.ts
    ├── cashflow.ts
    └── chart.ts
```

## How It Works

### 1. Data Input

Users add financial data through three simple forms:
- **Income**: Source, amount, frequency (weekly/biweekly/monthly/annual)
- **Expenses**: Name, amount, category, type (fixed/variable), frequency
- **Savings Goals**: Name, target amount, current amount, monthly contribution, priority

### 2. Calculations

All calculations are performed in pure functions:

#### Monthly Normalization
```typescript
Weekly: amount × 4.33
Biweekly: amount × 2.167
Annual: amount ÷ 12
Monthly: amount (no conversion)
```

#### Cashflow Formula
```typescript
discretionaryIncome = monthlyIncome - fixedExpenses - variableExpenses - savingsContributions
dailyBudget = discretionaryIncome ÷ daysInMonth
safeToSpend = discretionaryIncome - buffer (20% buffer)
```

#### Safe-to-Spend Status
- **Healthy** (Green): > 50% remaining
- **Warning** (Yellow): 20-50% remaining
- **Critical** (Red): < 20% remaining

### 3. Visualizations

All charts are built with Recharts:
- **Pie Chart**: Expense breakdown by category with colors
- **Radial Bar**: Safe-to-spend meter with status indicator
- **Area Chart**: Daily budget timeline showing money left each day
- **Progress Bars**: Savings goal tracking with completion %
- **Bar Chart**: 6-month forecast comparing income/expenses/savings

### 4. Data Persistence

All data is automatically persisted to browser localStorage via Zustand middleware. Data survives page refreshes and browser restarts.

## Key Features

### Currency Formatting
- Displays all amounts in USD format: `$1,234.56`
- Compact notation for large numbers: `$10K`, `$1.5M`

### Responsive Design
- Mobile-first approach
- Stacks vertically on mobile
- Grid layout on desktop (2-4 columns)
- Touch-friendly interactions

### Empty States
- Friendly welcome message when no data exists
- Clear call-to-action to get started
- Contextual empty states for each section

### Toast Notifications
- Success messages when adding data
- Confirmation dialogs before deletion
- Non-intrusive feedback

## Roadmap

### Phase 3 - UX Enhancements (Next)
- [ ] Onboarding wizard for first-time users
- [ ] Edit functionality for existing data
- [ ] Keyboard shortcuts
- [ ] Data export/import

### Phase 4 - Advanced Features
- [ ] Multi-month scenario modeling
- [ ] Budget vs actual tracking
- [ ] Recurring transaction templates
- [ ] Bill due date reminders
- [ ] Mobile app version

## Contributing

This is a personal project. Feel free to fork and customize for your own needs!

## License

MIT
