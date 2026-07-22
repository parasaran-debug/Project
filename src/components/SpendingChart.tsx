import { Card } from "@/components/ui/card";
import { Transaction, EXPENSE_CATEGORIES } from "@/types/finance";

interface SpendingChartProps {
  transactions: Transaction[];
}

export const SpendingChart = ({ transactions }: SpendingChartProps) => {
  // Calculate spending by category
  const expensesByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, transaction) => {
      acc[transaction.category] = (acc[transaction.category] || 0) + transaction.amount;
      return acc;
    }, {} as Record<string, number>);

  const totalExpenses = Object.values(expensesByCategory).reduce((sum, amount) => sum + amount, 0);

  const chartData = Object.entries(expensesByCategory).map(([categoryId, amount]) => {
    const categoryInfo = EXPENSE_CATEGORIES.find(cat => cat.id === categoryId);
    const percentage = totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0;
    
    return {
      category: categoryInfo?.name || categoryId,
      icon: categoryInfo?.icon || '📦',
      amount,
      percentage
    };
  }).sort((a, b) => b.amount - a.amount);

  if (totalExpenses === 0) {
    return (
      <Card className="p-6 shadow-card animate-fade-in">
        <h3 className="text-lg font-semibold mb-4">📊 Spending Breakdown</h3>
        <div className="text-center py-8 text-muted-foreground">
          <p>No expenses recorded yet.</p>
          <p className="text-sm">Add your first expense to see insights!</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6 shadow-card animate-fade-in">
      <h3 className="text-lg font-semibold mb-4">📊 Spending Breakdown</h3>
      
      <div className="space-y-3">
        {chartData.map((item, index) => (
          <div key={item.category} className="flex items-center space-x-3">
            <div className="text-lg">{item.icon}</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium truncate">{item.category}</span>
                <span className="text-sm font-medium">₹{item.amount.toFixed(2)}</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className="h-2 rounded-full bg-gradient-primary transition-all duration-500"
                  style={{ 
                    width: `${item.percentage}%`,
                    animationDelay: `${index * 100}ms`
                  }}
                />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>{item.percentage.toFixed(1)}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex justify-between items-center">
          <span className="font-medium">Total Expenses</span>
          <span className="font-bold text-expense">₹{totalExpenses.toFixed(2)}</span>
        </div>
      </div>
    </Card>
  );
};