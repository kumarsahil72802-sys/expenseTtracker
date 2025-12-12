import { Navbar } from "@/components/navbar"
import { AddExpenseForm } from "@/components/add-expense-form"

export default function AddExpensePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <AddExpenseForm />
      </main>
    </div>
  )
}
