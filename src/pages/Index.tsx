import React, { useState, useEffect } from "react";
import { DashboardCard } from "@/components/DashboardCard";
import { TransactionForm } from "@/components/TransactionForm";
import { BudgetProgress } from "@/components/BudgetProgress";
import { SpendingChart } from "@/components/SpendingChart";
import { RecentTransactions } from "@/components/RecentTransactions";
import { Button } from "@/components/ui/enhanced-button";
import { Card } from "@/components/ui/card";
import { Transaction, Budget, FinancialSummary } from "@/types/finance";
import { Plus, TrendingUp, TrendingDown, Wallet, Target } from "lucide-react";

const Index = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([
    {
      id: '1',
      category: 'food',
      limit: 500,
      spent: 320,
      period: 'monthly'
    },
    {
      id: '2',
      category: 'transportation',
      limit: 200,
      spent: 145,
      period: 'monthly'
    }
  ]);
  const [showForm, setShowForm] = useState<'income' | 'expense' | null>(null);

  // Calculate financial summary
  const financialSummary: FinancialSummary = React.useMemo(() => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    const monthlyTransactions = transactions.filter(t => {
      const transactionDate = new Date(t.date);
      return transactionDate.getMonth() === currentMonth && 
             transactionDate.getFullYear() === currentYear;
    });

    const totalIncome = monthlyTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalExpenses = monthlyTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const monthlyBudget = budgets.reduce((sum, b) => sum + b.limit, 0);
    const budgetUsed = (totalExpenses / monthlyBudget) * 100;

    return {
      totalIncome,
      totalExpenses,
      balance: totalIncome - totalExpenses,
      monthlyBudget,
      budgetUsed: isNaN(budgetUsed) ? 0 : budgetUsed
    };
  }, [transactions, budgets]);

  const handleAddTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: crypto.randomUUID()
    };
    
    setTransactions(prev => [newTransaction, ...prev]);
    setShowForm(null);

    // Update budget if it's an expense
    if (transaction.type === 'expense') {
      setBudgets(prev => prev.map(budget => 
        budget.category === transaction.category
          ? { ...budget, spent: budget.spent + transaction.amount }
          : budget
      ));
    }
  };

  // Load sample data on mount
  useEffect(() => {
    const sampleTransactions: Transaction[] = [
      {
        id: '1',
        amount: 3200,
        category: 'salary',
        description: 'Monthly salary',
        date: '2024-09-01',
        type: 'income'
      },
      {
        id: '2',
        amount: 85.50,
        category: 'food',
        description: 'Grocery shopping',
        date: '2024-09-02',
        type: 'expense'
      },
      {
        id: '3',
        amount: 25.00,
        category: 'transportation',
        description: 'Gas',
        date: '2024-09-02',
        type: 'expense'
      }
    ];
    setTransactions(sampleTransactions);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-dashboard text-primary-foreground py-6">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">SmartSpend</h1>
              <p className="text-primary-foreground/80">Your Personal Finance Tracker</p>
            </div>
            <div className="flex space-x-3">
              <Button 
                variant="floating" 
                size="floating"
                onClick={() => setShowForm('expense')}
                className="relative"
              >
                <Plus className="h-6 w-6" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Quick Actions */}
        {showForm && (
          <TransactionForm
            type={showForm}
            onSubmit={handleAddTransaction}
            onCancel={() => setShowForm(null)}
          />
        )}

        {!showForm && (
          <>
            {/* Dashboard Cards */}
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <DashboardCard
                title="Monthly Balance"
                value={financialSummary.balance}
                icon={<Wallet />}
                trend={{
                  value: 12.5,
                  isPositive: financialSummary.balance > 0
                }}
                className={financialSummary.balance >= 0 ? "border-l-4 border-l-success" : "border-l-4 border-l-expense"}
              />
              
              <DashboardCard
                title="Total Income"
                value={financialSummary.totalIncome}
                description="This month"
                icon={<TrendingUp />}
                className="border-l-4 border-l-success"
              />
              
              <DashboardCard
                title="Total Expenses"
                value={financialSummary.totalExpenses}
                description="This month"
                icon={<TrendingDown />}
                className="border-l-4 border-l-expense"
              />
              
              <DashboardCard
                title="Budget Usage"
                value={`${financialSummary.budgetUsed.toFixed(1)}%`}
                description={`₹${financialSummary.totalExpenses} of ₹${financialSummary.monthlyBudget}`}
                icon={<Target />}
                className={financialSummary.budgetUsed > 80 ? "border-l-4 border-l-warning" : "border-l-4 border-l-primary"}
              />
            </section>

            {/* Quick Add Buttons */}
            <section>
              <Card className="p-6 shadow-card">
                <h2 className="text-lg font-semibold mb-4">💰 Quick Actions</h2>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    variant="success" 
                    className="flex-1"
                    onClick={() => setShowForm('income')}
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Add Income
                  </Button>
                  <Button 
                    variant="expense" 
                    className="flex-1"
                    onClick={() => setShowForm('expense')}
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Add Expense
                  </Button>
                </div>
              </Card>
            </section>

            {/* Charts and Data */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <BudgetProgress budgets={budgets} />
              </div>
              <div className="lg:col-span-1">
                <SpendingChart transactions={transactions} />
              </div>
              <div className="lg:col-span-1">
                <RecentTransactions transactions={transactions} />
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
};

export default Index;
