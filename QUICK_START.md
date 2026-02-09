# FlowFund - Quick Start Guide

## 🚀 Getting Started in 3 Minutes

### 1. Install & Run

```bash
# Install dependencies (if not already done)
yarn install

# Start the development server
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 2. Add Your First Income

1. Click the **"Get Started"** button
2. You'll see a dialog with three tabs: **Income**, **Expenses**, **Savings**
3. In the **Income** tab, fill in:
   - **Source**: e.g., "Main Job"
   - **Amount**: e.g., 5000
   - **Frequency**: Select "monthly"
   - **Start Date**: Today's date (auto-filled)
4. Click **"Add Income"**
5. You'll see a success message and the dashboard will update

### 3. Add Some Expenses

1. Click **"Add Data"** in the header
2. Switch to the **Expenses** tab
3. Add a few expenses:
   - **Rent**: $1500/month, Category: Housing, Type: Fixed
   - **Groceries**: $500/month, Category: Food, Type: Variable
   - **Internet**: $80/month, Category: Utilities, Type: Fixed
4. Click **"Add Expense"** for each one

### 4. Add a Savings Goal (Optional)

1. Click **"Add Data"** again
2. Switch to the **Savings** tab
3. Add a goal:
   - **Goal Name**: "Emergency Fund"
   - **Target Amount**: 10000
   - **Current Amount**: 0
   - **Monthly Contribution**: 500
   - **Priority**: High
4. Click **"Add Savings Goal"**

### 5. Explore Your Dashboard

You should now see:
- **4 Summary Cards**: Income, Expenses, Savings, Discretionary
- **Expense Pie Chart**: Visual breakdown by category
- **Safe-to-Spend Meter**: How much you can safely spend (with 20% buffer)
- **Timeline Graph**: Daily budget projection for the month
- **Savings Goals**: Progress toward your goal
- **6-Month Forecast**: Projected cashflow

## 📱 Key Features

### Dashboard (Main Page)
- **Summary Cards**: Quick overview of your monthly finances
  - Total Income
  - Total Expenses (Fixed + Variable)
  - Savings Contributions
  - Discretionary Income (what's left for daily spending)

- **Expense Pie Chart**: See where your money goes
  - Hover for exact amounts
  - Percentages shown on chart

- **Safe-to-Spend Meter**: Know how much you can safely spend
  - 🟢 Green (>50%): Healthy
  - 🟡 Yellow (20-50%): Caution
  - 🔴 Red (<20%): Critical

- **Timeline Graph**: See your money deplete day-by-day
  - Shows projected balance for next 30 days
  - Based on daily budget

- **Savings Goals**: Track progress
  - Progress bars with percentages
  - Months remaining to reach goal
  - Priority indicators

- **Forecast**: Look 6 months ahead
  - Compare income vs expenses vs savings
  - Spot trends

### Settings Page
Click **"Settings"** in the header to:
- View all your financial data
- Delete income sources
- Delete expenses
- Delete savings goals
- Toggle income active/inactive

## 💡 Tips & Tricks

### Understanding Your Numbers

**Discretionary Income**:
```
Income - Fixed Expenses - Variable Expenses - Savings = Discretionary
```
This is what you have left for daily spending.

**Daily Budget**:
```
Discretionary Income ÷ Days in Month = Daily Budget
```
How much you can spend per day on average.

**Safe-to-Spend**:
```
Discretionary Income × 0.8 = Safe-to-Spend Amount
```
We keep a 20% buffer for unexpected expenses.

### Frequency Conversion
All amounts are converted to monthly:
- **Weekly**: Amount × 4.33
- **Bi-weekly**: Amount × 2.167
- **Monthly**: No conversion
- **Annual**: Amount ÷ 12

Example: $1,000/week = $4,330/month

### Categories
Choose from 10 expense categories:
- **Housing**: Rent, mortgage, property tax
- **Transportation**: Car payment, gas, insurance
- **Food**: Groceries, dining out
- **Utilities**: Electric, water, internet
- **Insurance**: Health, life insurance
- **Healthcare**: Doctors, prescriptions
- **Entertainment**: Streaming, hobbies, fun
- **Shopping**: Clothes, household items
- **Debt**: Credit cards, loans
- **Other**: Everything else

### Fixed vs Variable Expenses
- **Fixed**: Same amount each month (rent, subscriptions)
- **Variable**: Changes monthly (groceries, gas)

### Savings Priority
- **High**: Emergency fund, critical goals
- **Medium**: Important but not urgent
- **Low**: Nice-to-have goals

## 🎯 Example Setup

### Sample Budget (Monthly)
**Income**: $5,000
- Main Job: $5,000/month

**Fixed Expenses**: $2,000
- Rent: $1,500
- Car Payment: $300
- Insurance: $150
- Internet: $50

**Variable Expenses**: $800
- Groceries: $500
- Gas: $200
- Entertainment: $100

**Savings**: $500
- Emergency Fund: $500/month

**Discretionary**: $1,700
- Daily Budget: ~$57/day
- Safe-to-Spend: $1,360 (80%)

## 🔄 Common Workflows

### Weekly Check-in
1. Open dashboard
2. Check safe-to-spend meter
3. Review timeline for week ahead
4. Adjust spending if needed

### Monthly Setup
1. Add any new income sources
2. Add/update recurring expenses
3. Adjust savings contributions
4. Review forecast for next 6 months

### Spring Cleaning
1. Go to Settings
2. Delete old/inactive income sources
3. Remove one-time expenses
4. Update completed goals

## 🛠 Troubleshooting

### Data Not Saving?
- Check browser localStorage is enabled
- Try a different browser
- Clear cache and reload

### Charts Not Displaying?
- Make sure you've added data
- Check browser console for errors
- Try refreshing the page

### Numbers Look Wrong?
- Verify amounts are correct
- Check frequency selections
- Remember: all shown as monthly

### Can't Delete Item?
- Make sure to confirm the dialog
- Check you're in Settings page
- Try refreshing and trying again

## 📊 Advanced Usage

### Multiple Income Sources
Add all your income:
- Main job (monthly)
- Side hustle (weekly)
- Investments (annual)

FlowFund normalizes everything to monthly automatically.

### Tracking Irregular Expenses
For expenses that vary:
- Use Variable type
- Enter average monthly amount
- Adjust as needed

### Goal Planning
Use the forecast to:
- See when goals will be reached
- Plan for large purchases
- Model different scenarios

### Inactive Income
Toggle income "inactive" to:
- Model job loss
- Plan career changes
- Test "what-if" scenarios

## 🎓 Learning Your Finances

### Week 1: Data Entry
- Add all income sources
- List all expenses
- Set savings goals
- Get familiar with dashboard

### Week 2: Analysis
- Study your expense categories
- Check safe-to-spend meter daily
- Notice spending patterns
- Adjust if needed

### Week 3: Optimization
- Find categories to reduce
- Increase savings if possible
- Balance fixed vs variable
- Set realistic goals

### Week 4: Forecasting
- Use 6-month forecast
- Plan for irregular expenses
- Model salary changes
- Set new goals

## 🚀 Next Steps

1. **Start Simple**: Add basic income and expenses
2. **Build Habit**: Check dashboard weekly
3. **Iterate**: Adjust as you learn
4. **Optimize**: Find savings opportunities
5. **Plan Ahead**: Use forecast for decisions

## 💬 Need Help?

- Check the README.md for technical details
- Review IMPLEMENTATION_SUMMARY.md for features
- See VERIFICATION.md for testing info

---

**You're all set!** Start by adding your income, then expenses, then goals. Your personalized cashflow dashboard will appear instantly.

Happy budgeting! 💰📊
