"use client"

import { useState, useMemo } from "react"
import { Navbar } from "@/components/navbar"
import { ExpenseCard } from "@/components/expense-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useExpenses } from "@/contexts/expense-context"
import { Search, Filter, X } from "lucide-react"
import Link from "next/link"

const categories = ["All", "Food", "Transport", "Entertainment", "Utilities", "Healthcare", "Shopping", "Other"]

export default function ExpensesPage() {
  const { expenses, deleteExpense } = useExpenses()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [dateFilter, setDateFilter] = useState("")

  // Filter expenses based on search, category, and date
  const filteredExpenses = useMemo(() => {
    return expenses.filter((expense) => {
      // Search filter
      const matchesSearch =
        expense.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        expense.description?.toLowerCase().includes(searchTerm.toLowerCase())

      // Category filter
      const matchesCategory = selectedCategory === "All" || expense.category === selectedCategory

      // Date filter
      const matchesDate = !dateFilter || new Date(expense.date).toISOString().split("T")[0] === dateFilter

      return matchesSearch && matchesCategory && matchesDate
    })
  }, [expenses, searchTerm, selectedCategory, dateFilter])

  // Calculate filtered total
  const filteredTotal = useMemo(() => {
    return filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0)
  }, [filteredExpenses])

  // Clear all filters
  const clearFilters = () => {
    setSearchTerm("")
    setSelectedCategory("All")
    setDateFilter("")
  }

  const hasActiveFilters = searchTerm !== "" || selectedCategory !== "All" || dateFilter !== ""

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-foreground">All Expenses</h1>
          <p className="text-muted-foreground">View and manage all your expenses</p>
        </div>

        {/* Filters */}
        <div className="mb-6 space-y-4 rounded-lg border border-border bg-card p-4">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-card-foreground">
              <Filter className="h-5 w-5" />
              Filters
            </h2>
            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={clearFilters} className="text-muted-foreground">
                <X className="mr-1 h-4 w-4" />
                Clear All
              </Button>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search expenses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>

            {/* Category Filter */}
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger>
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Date Filter */}
            <Input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              placeholder="Filter by date"
            />
          </div>
        </div>

        {/* Summary */}
        <div className="mb-6 flex items-center justify-between rounded-lg border border-border bg-card p-4">
          <div>
            <p className="text-sm text-muted-foreground">
              Showing {filteredExpenses.length} of {expenses.length} expenses
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Total</p>
            <p className="text-2xl font-bold text-card-foreground">${filteredTotal.toFixed(2)}</p>
          </div>
        </div>

        {/* Expense List */}
        {filteredExpenses.length === 0 ? (
          <div className="rounded-lg border border-border bg-card py-16 text-center">
            <p className="mb-4 text-lg text-muted-foreground">
              {expenses.length === 0
                ? "No expenses yet. Start tracking your spending!"
                : "No expenses match your filters."}
            </p>
            {expenses.length === 0 ? (
              <Link href="/add-expense">
                <Button>Add Your First Expense</Button>
              </Link>
            ) : (
              <Button onClick={clearFilters} variant="outline">
                Clear Filters
              </Button>
            )}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {filteredExpenses.map((expense) => (
              <ExpenseCard key={expense.id} expense={expense} onDelete={deleteExpense} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
