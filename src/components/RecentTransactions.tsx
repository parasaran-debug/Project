import { Card } from "@/components/ui/card";
import { Transaction, EXPENSE_CATEGORIES, INCOME_SOURCES } from "@/types/finance";
import { format } from "date-fns";

interface RecentTransactionsProps {
  transactions: Transaction[];
}

export const RecentTransactions = ({ transactions }: RecentTransactionsProps) => {
  const recentTransactions = transactions
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  const getCategoryInfo = (categoryId: string, type: 'income' | 'expense') => {
    const categories = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_SOURCES;
    return categories.find(cat => cat.id === categoryId) || { name: categoryId, icon: '📦' };
  };

  if (recentTransactions.length === 0) {
    return (
      <Card className="p-6 shadow-card animate-fade-in">
        <h3 className="text-lg font-semibold mb-4">📋 Recent Transactions</h3>
        <div className="text-center py-8 text-muted-foreground">
          <p>No transactions yet.</p>
          <p className="text-sm">Add your first transaction to get started!</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6 shadow-card animate-fade-in">
      <h3 className="text-lg font-semibold mb-4">📋 Recent Transactions</h3>
      
      <div className="space-y-3">
        {recentTransactions.map((transaction) => {
          const categoryInfo = getCategoryInfo(transaction.category, transaction.type);
          const isIncome = transaction.type === 'income';
          
          return (
            <div key={transaction.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
              <div className="flex items-center space-x-3">
                <div className="text-lg">{categoryInfo.icon}</div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{categoryInfo.name}</p>
                  {transaction.description && (
                    <p className="text-sm text-muted-foreground truncate">
                      {transaction.description}
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground">
                    {format(new Date(transaction.date), 'MMM dd, yyyy')}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-bold ${isIncome ? 'text-success' : 'text-expense'}`}>
                  {isIncome ? '+' : '-'}₹{transaction.amount.toFixed(2)}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};