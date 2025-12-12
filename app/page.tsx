"use client"

import { useMemo } from "react"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useExpenses } from "@/contexts/expense-context"
import { DollarSign, TrendingUp, ShoppingBag, Calendar, ArrowRight } from "lucide-react"

export default function DashboardPage() {
  const { expenses } = useExpenses()

  // Calculate summary statistics
  const summary = useMemo(() => {
    const total = expenses.reduce((sum, expense) => sum + expense.amount, 0)

    const currentMonth = new Date().getMonth()
    const currentYear = new Date().getFullYear()
    const monthlyExpenses = expenses.filter((expense) => {
      const expenseDate = new Date(expense.date)
      return expenseDate.getMonth() === currentMonth && expenseDate.getFullYear() === currentYear
    })
    const monthlyTotal = monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0)

    // Category breakdown
    const categoryTotals: Record<string, number> = {}
    expenses.forEach((expense) => {
      categoryTotals[expense.category] = (categoryTotals[expense.category] || 0) + expense.amount
    })

    const topCategory = Object.entries(categoryTotals).sort(([, a], [, b]) => b - a)[0]

    return {
      total,
      monthlyTotal,
      count: expenses.length,
      monthlyCount: monthlyExpenses.length,
      topCategory: topCategory ? topCategory[0] : "N/A",
      topCategoryAmount: topCategory ? topCategory[1] : 0,
    }
  }, [expenses])

  // Recent expenses (last 5)
  const recentExpenses = useMemo(() => {
    return [...expenses].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5)
  }, [expenses])

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Track your expenses and manage your finances</p>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Total Expenses */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Expenses</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-card-foreground">${summary.total.toFixed(2)}</div>
              <p className="mt-1 text-xs text-muted-foreground">{summary.count} total transactions</p>
            </CardContent>
          </Card>

          {/* This Month */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">This Month</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-card-foreground">${summary.monthlyTotal.toFixed(2)}</div>
              <p className="mt-1 text-xs text-muted-foreground">{summary.monthlyCount} transactions</p>
            </CardContent>
          </Card>

          {/* Top Category */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Top Category</CardTitle>
              <ShoppingBag className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-card-foreground">{summary.topCategory}</div>
              <p className="mt-1 text-xs text-muted-foreground">${summary.topCategoryAmount.toFixed(2)} spent</p>
            </CardContent>
          </Card>

          {/* Average per Transaction */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Average Expense</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-card-foreground">
                ${summary.count > 0 ? (summary.total / summary.count).toFixed(2) : "0.00"}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">Per transaction</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Expenses */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Recent Expenses</CardTitle>
              <Link href="/expenses">
                <Button variant="ghost" size="sm">
                  View All
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            {recentExpenses.length === 0 ? (
              <div className="py-12 text-center">
                <p className="mb-4 text-muted-foreground">No expenses yet. Start tracking your spending!</p>
                <Link href="/add-expense">
                  <Button>Add Your First Expense</Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {recentExpenses.map((expense) => (
                  <div
                    key={expense.id}
                    className="flex items-center justify-between rounded-lg border border-border p-4"
                  >
                    <div className="flex-1">
                      <h4 className="font-semibold text-card-foreground">{expense.title}</h4>
                      <div className="mt-1 flex items-center gap-3 text-sm text-muted-foreground">
                        <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium">
                          {expense.category}
                        </span>
                        <span>
                          {new Date(expense.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-card-foreground">${expense.amount.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
