"use client";

import { useState, useEffect } from "react";
import { Loader2, FileText, Search, Plus, Trash2, Edit2 } from "lucide-react";
import Link from "next/link";
import { formatCurrency } from "@/lib/format";

interface Order {
    id: string;
    customerName: string;
    total_paise: number;
    status: string;
    createdAt: string;
    items: any[];
}

export default function BillingPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetch("/api/admin/orders") // Reusing existing orders API
            .then(res => res.json())
            .then(data => {
                setOrders(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    const filteredOrders = orders.filter(o =>
        o.customerName.toLowerCase().includes(search.toLowerCase()) ||
        o.id.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) return <div className="flex justify-center p-8"><Loader2 className="h-8 w-8 animate-spin" /></div>;

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Billing & Invoices</h1>

            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 bg-card border p-2 rounded-lg shadow-sm max-w-sm flex-1">
                    <Search className="h-4 w-4 text-muted-foreground" />
                    <input
                        placeholder="Search by Order ID or Name..."
                        className="flex-1 bg-transparent outline-none text-sm"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>
                <Link
                    href="/admin/billing/new"
                    className="ml-4 inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90"
                >
                    <Plus className="mr-2 h-4 w-4" />
                    Create Invoice
                </Link>
            </div>

            <div className="rounded-xl border bg-card shadow-sm">
                <div className="p-0">
                    <table className="w-full text-sm">
                        <thead className="bg-muted/50">
                            <tr className="text-left">
                                <th className="p-4 font-medium">Order ID</th>
                                <th className="p-4 font-medium">Date</th>
                                <th className="p-4 font-medium">Customer</th>
                                <th className="p-4 font-medium">Status</th>
                                <th className="p-4 font-medium text-right">Total</th>
                                <th className="p-4 w-[100px]"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredOrders.map((order) => (
                                <tr key={order.id} className="border-b last:border-0 hover:bg-muted/50">
                                    <td className="p-4 font-mono">{order.id.slice(-6)}</td>
                                    <td className="p-4">{new Date(order.createdAt).toLocaleDateString()}</td>
                                    <td className="p-4 font-medium">{order.customerName}</td>
                                    <td className="p-4">
                                        <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                                            order.status === 'cancelled' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                                            }`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right font-medium">
                                        {formatCurrency(order.total_paise)}
                                    </td>
                                    <td className="p-4 text-right flex justify-end gap-2">
                                        <Link
                                            href={`/admin/billing/${order.id}/edit`}
                                            className="inline-flex items-center justify-center p-2 rounded-md text-sm font-medium hover:bg-muted text-muted-foreground hover:text-foreground"
                                            title="Edit Invoice"
                                        >
                                            <Edit2 className="h-4 w-4" />
                                        </Link>
                                        <Link
                                            href={`/admin/billing/${order.id}`}
                                            className="inline-flex items-center justify-center rounded-md text-sm font-medium text-primary hover:text-primary/80 btn-ghost"
                                        >
                                            <FileText className="h-4 w-4 mr-1" />
                                            Invoice
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
