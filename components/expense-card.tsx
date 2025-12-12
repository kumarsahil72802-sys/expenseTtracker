"use client"

import { Trash2, Calendar, Tag } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Expense } from "@/contexts/expense-context"
import { cn } from "@/lib/utils"

interface ExpenseCardProps {
  expense: Expense
  onDelete: (id: string) => void
}

// Category color mapping
const categoryColors: Record<string, string> = {
  food: "bg-chart-2 text-secondary-foreground",
  transport: "bg-chart-1 text-primary-foreground",
  entertainment: "bg-chart-3 text-primary-foreground",
  utilities: "bg-chart-4 text-primary-foreground",
  healthcare: "bg-chart-5 text-primary-foreground",
  shopping: "bg-primary text-primary-foreground",
  other: "bg-muted text-muted-foreground",
}

export function ExpenseCard({ expense, onDelete }: ExpenseCardProps) {
  // Format the date
  const formattedDate = new Date(expense.date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })

  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          {/* Left section: Title, category, date */}
          <div className="flex-1 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-lg font-semibold leading-tight text-card-foreground">{expense.title}</h3>
            </div>

            {/* Description if exists */}
            {expense.description && <p className="text-sm text-muted-foreground line-clamp-2">{expense.description}</p>}

            {/* Category and Date */}
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <div className="flex items-center gap-1.5">
                <Tag className="h-3.5 w-3.5 text-muted-foreground" />
                <span
                  className={cn(
                    "rounded-full px-2.5 py-0.5 text-xs font-medium",
                    categoryColors[expense.category.toLowerCase()] || categoryColors.other,
                  )}
                >
                  {expense.category}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Calendar className="h-3.5 w-3.5" />
                <span className="text-xs">{formattedDate}</span>
              </div>
            </div>
          </div>

          {/* Right section: Amount and Delete button */}
          <div className="flex flex-col items-end gap-2">
            <div className="text-right">
              <p className="text-2xl font-bold text-card-foreground">${expense.amount.toFixed(2)}</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDelete(expense.id)}
              className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
              title="Delete expense"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
