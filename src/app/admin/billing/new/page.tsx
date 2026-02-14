"use client";

import { useState, useEffect } from "react";
import { Loader2, Plus, Search, Trash2, Save } from "lucide-react";
import { formatCurrency } from "@/lib/format";
import { useRouter } from "next/navigation";

interface Product {
    id: string;
    title: string;
    price_paise: number;
    variants: any[];
}

export default function NewInvoicePage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [products, setProducts] = useState<Product[]>([]);
    const [search, setSearch] = useState("");
    const [searchResults, setSearchResults] = useState<Product[]>([]);

    // Invoice State
    const [items, setItems] = useState<any[]>([]);
    const [customer, setCustomer] = useState({
        name: "",
        email: "",
        address: "",
        city: "",
        state: "",
        zip: ""
    });

    useEffect(() => {
        // Load initial products for search
        fetch("/api/admin/products").then(res => res.json()).then(setProducts);
    }, []);

    useEffect(() => {
        if (search.length > 1) {
            setSearchResults(products.filter(p => p.title.toLowerCase().includes(search.toLowerCase())));
        } else {
            setSearchResults([]);
        }
    }, [search, products]);

    const addItem = (product: Product) => {
        const existing = items.find(i => i.productId === product.id);
        if (existing) {
            setItems(items.map(i => i.productId === product.id ? { ...i, quantity: i.quantity + 1 } : i));
        } else {
            setItems([...items, {
                productId: product.id,
                title: product.title,
                price_paise: product.price_paise,
                quantity: 1,
                variantId: product.variants[0]?.id // Default to first variant
            }]);
        }
        setSearch("");
    };

    const updateQuantity = (index: number, qty: number) => {
        const newItems = [...items];
        if (qty < 1) return;
        newItems[index].quantity = qty;
        setItems(newItems);
    };

    const removeItem = (index: number) => {
        setItems(items.filter((_, i) => i !== index));
    };

    const total = items.reduce((sum, item) => sum + (item.price_paise * item.quantity), 0);

    const handleSubmit = async () => {
        if (!customer.name || items.length === 0) {
            alert("Please fill customer name and add items.");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch("/api/admin/orders", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    customerName: customer.name,
                    customerEmail: customer.email,
                    shippingAddress: customer.address,
                    city: customer.city,
                    state: customer.state,
                    zip: customer.zip,
                    items: items,
                    status: "paid" // Manual invoices usually paid
                })
            });

            if (res.ok) {
                router.push("/admin/billing");
            } else {
                alert("Failed to create invoice");
            }
        } catch (error) {
            alert("Error creating invoice");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold tracking-tight">Create New Invoice</h1>

            <div className="grid md:grid-cols-2 gap-6">
                {/* Customer Details */}
                <div className="bg-card border rounded-xl p-6 space-y-4 shadow-sm">
                    <h3 className="font-semibold text-lg">Customer Details</h3>
                    <input
                        className="w-full p-2 border rounded-md bg-transparent"
                        placeholder="Customer Name *"
                        value={customer.name}
                        onChange={e => setCustomer({ ...customer, name: e.target.value })}
                    />
                    <input
                        className="w-full p-2 border rounded-md bg-transparent"
                        placeholder="Email (Optional)"
                        value={customer.email}
                        onChange={e => setCustomer({ ...customer, email: e.target.value })}
                    />
                    <textarea
                        className="w-full p-2 border rounded-md bg-transparent"
                        placeholder="Address"
                        value={customer.address}
                        onChange={e => setCustomer({ ...customer, address: e.target.value })}
                    />
                    <div className="grid grid-cols-3 gap-2">
                        <input
                            className="p-2 border rounded-md bg-transparent"
                            placeholder="City"
                            value={customer.city}
                            onChange={e => setCustomer({ ...customer, city: e.target.value })}
                        />
                        <input
                            className="p-2 border rounded-md bg-transparent"
                            placeholder="State"
                            value={customer.state}
                            onChange={e => setCustomer({ ...customer, state: e.target.value })}
                        />
                        <input
                            className="p-2 border rounded-md bg-transparent"
                            placeholder="ZIP"
                            value={customer.zip}
                            onChange={e => setCustomer({ ...customer, zip: e.target.value })}
                        />
                    </div>
                </div>

                {/* Product Search & List */}
                <div className="space-y-4">
                    <div className="relative">
                        <div className="flex items-center gap-2 bg-card border p-3 rounded-lg shadow-sm">
                            <Search className="h-4 w-4 text-muted-foreground" />
                            <input
                                placeholder="Search products to add..."
                                className="flex-1 bg-transparent outline-none"
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                            />
                        </div>
                        {searchResults.length > 0 && (
                            <div className="absolute top-full left-0 right-0 z-10 bg-popover border rounded-md shadow-lg mt-1 max-h-[200px] overflow-auto">
                                {searchResults.map(p => (
                                    <button
                                        key={p.id}
                                        className="w-full text-left p-2 hover:bg-muted flex justify-between"
                                        onClick={() => addItem(p)}
                                    >
                                        <span>{p.title}</span>
                                        <span className="font-mono">{formatCurrency(p.price_paise)}</span>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="bg-card border rounded-xl shadow-sm overflow-hidden">
                        <table className="w-full text-sm">
                            <thead className="bg-muted/50">
                                <tr className="text-left">
                                    <th className="p-3">Item</th>
                                    <th className="p-3 w-[100px]">Qty</th>
                                    <th className="p-3 text-right">Total</th>
                                    <th className="p-3 w-[40px]"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {items.map((item, idx) => (
                                    <tr key={idx} className="border-b last:border-0">
                                        <td className="p-3 font-medium">{item.title}</td>
                                        <td className="p-3">
                                            <input
                                                type="number"
                                                className="w-16 p-1 border rounded text-center"
                                                value={item.quantity}
                                                onChange={e => updateQuantity(idx, Number(e.target.value))}
                                            />
                                        </td>
                                        <td className="p-3 text-right">
                                            {formatCurrency(item.price_paise * item.quantity)}
                                        </td>
                                        <td className="p-3">
                                            <button onClick={() => removeItem(idx)} className="text-destructive hover:bg-destructive/10 p-1 rounded">
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {items.length === 0 && (
                                    <tr><td colSpan={4} className="p-8 text-center text-muted-foreground">No items added.</td></tr>
                                )}
                            </tbody>
                            <tfoot className="bg-muted/20 font-bold">
                                <tr>
                                    <td colSpan={2} className="p-4 text-right">Total:</td>
                                    <td className="p-4 text-right text-lg">{formatCurrency(total)}</td>
                                    <td></td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>

                    <button
                        onClick={handleSubmit}
                        disabled={loading || items.length === 0}
                        className="w-full btn-primary bg-primary text-primary-foreground py-3 rounded-xl font-bold hover:opacity-90 disabled:opacity-50 flex justify-center items-center gap-2"
                    >
                        {loading ? <Loader2 className="animate-spin" /> : <Save className="h-5 w-5" />}
                        Generate Invoice
                    </button>
                </div>
            </div>
        </div>
    );
}
