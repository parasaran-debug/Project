import { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface DashboardCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon?: ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
}

export const DashboardCard = ({
  title,
  value,
  description,
  icon,
  trend,
  className
}: DashboardCardProps) => {
  const formatValue = (val: string | number) => {
    if (typeof val === 'number') {
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR'
      }).format(val);
    }
    return val;
  };

  return (
    <Card className={cn("p-6 shadow-card hover:shadow-elevated transition-all duration-300 animate-scale-in", className)}>
      <div className="flex items-center justify-between">
        <div className="space-y-2 flex-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <div className="flex items-baseline space-x-2">
            <p className="text-2xl font-bold text-foreground">{formatValue(value)}</p>
            {trend && (
              <span
                className={cn(
                  "text-sm font-medium px-2 py-1 rounded-full",
                  trend.isPositive
                    ? "text-success bg-success-light"
                    : "text-expense bg-expense-light"
                )}
              >
                {trend.isPositive ? "+" : ""}{trend.value}%
              </span>
            )}
          </div>
          {description && (
            <p className="text-sm text-muted-foreground">{description}</p>
          )}
        </div>
        {icon && (
          <div className="text-2xl opacity-70">
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
};