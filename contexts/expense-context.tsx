"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

// Define expense type
export interface Expense {
  id: string
  title: string
  amount: number
  category: string
  date: string
  description?: string
}

// Define context type
interface ExpenseContextType {
  expenses: Expense[]
  addExpense: (expense: Omit<Expense, "id">) => void
  deleteExpense: (id: string) => void
  updateExpense: (id: string, expense: Partial<Expense>) => void
}

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined)

// Custom hook to use the expense context
export function useExpenses() {
  const context = useContext(ExpenseContext)
  if (!context) {
    throw new Error("useExpenses must be used within an ExpenseProvider")
  }
  return context
}

// Provider component to wrap the app
export function ExpenseProvider({ children }: { children: React.ReactNode }) {
  const [expenses, setExpenses] = useState<Expense[]>([])

  // Load expenses from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("expenses")
    if (stored) {
      try {
        setExpenses(JSON.parse(stored))
      } catch (error) {
        console.error("Failed to parse stored expenses:", error)
      }
    }
  }, [])

  // Save expenses to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses))
  }, [expenses])

  // Add a new expense
  const addExpense = (expense: Omit<Expense, "id">) => {
    const newExpense: Expense = {
      ...expense,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    }
    setExpenses((prev) => [newExpense, ...prev])
  }

  // Delete an expense by id
  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id))
  }

  // Update an expense by id
  const updateExpense = (id: string, updatedFields: Partial<Expense>) => {
    setExpenses((prev) => prev.map((expense) => (expense.id === id ? { ...expense, ...updatedFields } : expense)))
  }

  return (
    <ExpenseContext.Provider value={{ expenses, addExpense, deleteExpense, updateExpense }}>
      {children}
    </ExpenseContext.Provider>
  )
}
