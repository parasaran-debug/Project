import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Budget } from "@/types/finance";
import { EXPENSE_CATEGORIES } from "@/types/finance";

interface BudgetProgressProps {
  budgets: Budget[];
}

export const BudgetProgress = ({ budgets }: BudgetProgressProps) => {
  const getCategoryInfo = (categoryId: string) => {
    return EXPENSE_CATEGORIES.find(cat => cat.id === categoryId) || 
           { name: categoryId, icon: '📦' };
  };

  return (
    <Card className="p-6 shadow-card animate-fade-in">
      <h3 className="text-lg font-semibold mb-4">💰 Budget Overview</h3>
      
      <div className="space-y-4">
        {budgets.map((budget) => {
          const categoryInfo = getCategoryInfo(budget.category);
          const percentage = Math.min((budget.spent / budget.limit) * 100, 100);
          const isOverBudget = budget.spent > budget.limit;
          
          return (
            <div key={budget.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-lg">{categoryInfo.icon}</span>
                  <span className="font-medium">{categoryInfo.name}</span>
                </div>
                <div className="text-sm text-muted-foreground">
                  ₹{budget.spent.toFixed(2)} / ₹{budget.limit.toFixed(2)}
                </div>
              </div>
              
              <div className="space-y-1">
                <Progress 
                  value={percentage} 
                  className={`h-2 ${isOverBudget ? 'progress-error' : ''}`}
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{percentage.toFixed(1)}% used</span>
                  {isOverBudget && (
                    <span className="text-expense font-medium">Over budget!</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        
        {budgets.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <p>No budgets set up yet.</p>
            <p className="text-sm">Create your first budget to track spending!</p>
          </div>
        )}
      </div>
    </Card>
  );
};