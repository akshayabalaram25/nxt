"use client";

import { useState, useEffect } from "react";
import { Loader2, Plus, Trash2, TrendingUp, TrendingDown, DollarSign } from "lucide-react";
import { formatCurrency } from "@/lib/format";

interface Expense {
    id: string;
    description: string;
    amount_paise: number;
    category: string;
    date: string;
}

interface Stats {
    revenue: number;
    expenses: number;
    netProfit: number;
}

export default function FinancePage() {
    const [loading, setLoading] = useState(true);
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [stats, setStats] = useState<Stats | null>(null);
    const [isAdding, setIsAdding] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        description: "",
        amount: "",
        category: "General",
        date: new Date().toISOString().split('T')[0]
    });

    const fetchData = async () => {
        setLoading(true);
        try {
            const [expRes, statsRes] = await Promise.all([
                fetch("/api/admin/finance/expenses"),
                fetch("/api/admin/finance/stats")
            ]);

            const expData = await expRes.json();
            const statsData = await statsRes.json();

            if (Array.isArray(expData)) {
                setExpenses(expData);
            } else {
                setExpenses([]);
            }
            setStats(statsData);
        } catch (error) {
            console.error("Failed to fetch finance data", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleAddExpense = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsAdding(true);
        try {
            const res = await fetch("/api/admin/finance/expenses", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                setFormData({ description: "", amount: "", category: "General", date: new Date().toISOString().split('T')[0] });
                fetchData(); // Refresh data
            }
        } catch (error) {
            alert("Failed to add expense");
        } finally {
            setIsAdding(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure?")) return;
        try {
            await fetch(`/api/admin/finance/expenses/${id}`, { method: "DELETE" });
            fetchData();
        } catch (error) {
            alert("Failed to delete expense");
        }
    };

    if (loading && !stats) return <div className="flex justify-center p-8"><Loader2 className="h-8 w-8 animate-spin" /></div>;

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Finance & Expenses</h1>

            {/* Stats Cards */}
            <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-xl border bg-card p-6 shadow-sm">
                    <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <TrendingUp className="h-4 w-4 text-green-500" /> Total Revenue
                    </div>
                    <div className="mt-2 text-2xl font-bold text-green-600">
                        {stats ? formatCurrency(stats.revenue * 100) : "..."}
                    </div>
                </div>
                <div className="rounded-xl border bg-card p-6 shadow-sm">
                    <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <TrendingDown className="h-4 w-4 text-red-500" /> Total Expenses
                    </div>
                    <div className="mt-2 text-2xl font-bold text-red-600">
                        {stats ? formatCurrency(stats.expenses * 100) : "..."}
                    </div>
                </div>
                <div className="rounded-xl border bg-card p-6 shadow-sm">
                    <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <DollarSign className="h-4 w-4 text-blue-500" /> Net Profit
                    </div>
                    <div className={`mt-2 text-2xl font-bold ${stats && stats.netProfit >= 0 ? "text-blue-600" : "text-red-600"}`}>
                        {stats ? formatCurrency(stats.netProfit * 100) : "..."}
                    </div>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                {/* Add Expense Form */}
                <div className="md:col-span-1">
                    <div className="rounded-xl border bg-card p-6 shadow-sm space-y-4">
                        <h3 className="font-semibold">Add New Expense</h3>
                        <form onSubmit={handleAddExpense} className="space-y-4">
                            <div>
                                <label className="text-sm font-medium">Description</label>
                                <input
                                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                    value={formData.description}
                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                                    required
                                    placeholder="e.g. Shop Rent"
                                />
                            </div>
                            <div>
                                <label className="text-sm font-medium">Amount (₹)</label>
                                <input
                                    type="number"
                                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                    value={formData.amount}
                                    onChange={e => setFormData({ ...formData, amount: e.target.value })}
                                    required
                                    placeholder="0.00"
                                />
                            </div>
                            <div>
                                <label className="text-sm font-medium">Category</label>
                                <select
                                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                    value={formData.category}
                                    onChange={e => setFormData({ ...formData, category: e.target.value })}
                                >
                                    <option>General</option>
                                    <option>Rent</option>
                                    <option>Inventory</option>
                                    <option>Marketing</option>
                                    <option>Salaries</option>
                                    <option>Utilities</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-sm font-medium">Date</label>
                                <input
                                    type="date"
                                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                    value={formData.date}
                                    onChange={e => setFormData({ ...formData, date: e.target.value })}
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={isAdding}
                                className="inline-flex w-full items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 disabled:opacity-50"
                            >
                                {isAdding ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Plus className="mr-2 h-4 w-4" />}
                                Add Expense
                            </button>
                        </form>
                    </div>
                </div>

                {/* Expense List */}
                <div className="md:col-span-2">
                    <div className="rounded-xl border bg-card shadow-sm">
                        <div className="p-6 border-b">
                            <h3 className="font-semibold">Recent Expenses</h3>
                        </div>
                        <div className="p-0">
                            <table className="w-full text-sm">
                                <thead className="bg-muted/50">
                                    <tr className="text-left">
                                        <th className="p-4 font-medium">Date</th>
                                        <th className="p-4 font-medium">Description</th>
                                        <th className="p-4 font-medium">Category</th>
                                        <th className="p-4 font-medium text-right">Amount</th>
                                        <th className="p-4 w-[50px]"></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {expenses.map((expense) => (
                                        <tr key={expense.id} className="border-b last:border-0 hover:bg-muted/50">
                                            <td className="p-4">{new Date(expense.date).toLocaleDateString()}</td>
                                            <td className="p-4 font-medium">{expense.description}</td>
                                            <td className="p-4">
                                                <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">
                                                    {expense.category}
                                                </span>
                                            </td>
                                            <td className="p-4 text-right text-red-600 font-medium">
                                                -{formatCurrency(expense.amount_paise)}
                                            </td>
                                            <td className="p-4 text-right">
                                                <button onClick={() => handleDelete(expense.id)} className="text-muted-foreground hover:text-destructive">
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {expenses.length === 0 && (
                                        <tr>
                                            <td colSpan={5} className="p-8 text-center text-muted-foreground">
                                                No expenses recorded yet.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
