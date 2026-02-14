"use client";

import { useState, useEffect } from "react";
import { Loader2, AlertTriangle, Save, Search, Plus, Trash2 } from "lucide-react";

interface Variant {
    id: string;
    sku: string;
    stock: number;
    color: string;
    size: string;
}

interface Product {
    id: string;
    title: string;
    variants: Variant[];
}

export default function InventoryPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [editingId, setEditingId] = useState<string | null>(null);
    const [tempStock, setTempStock] = useState<number>(0);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchInventory();
    }, []);

    const fetchInventory = async () => {
        try {
            const res = await fetch("/api/admin/inventory");
            const data = await res.json();
            setProducts(data);
            setLoading(false);
        } catch (error) {
            console.error("Failed to load inventory");
            setLoading(false);
        }
    };

    const handleEdit = (variant: Variant) => {
        setEditingId(variant.id);
        setTempStock(variant.stock);
    };

    const handleSave = async (variantId: string) => {
        setSaving(true);
        try {
            const res = await fetch("/api/admin/inventory", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ variantId, stock: tempStock })
            });

            if (res.ok) {
                setProducts(products.map(p => ({
                    ...p,
                    variants: p.variants.map(v => v.id === variantId ? { ...v, stock: tempStock } : v)
                })));
                setEditingId(null);
            }
        } catch (error) {
            alert("Failed to update stock");
        } finally {
            setSaving(false);
        }
    };

    const handleDeleteProduct = async (productId: string) => {
        if (!confirm("Are you sure you want to delete this product? This action cannot be undone.")) return;
        try {
            const res = await fetch(`/api/admin/products/${productId}`, { method: "DELETE" });
            if (res.ok) {
                setProducts(products.filter(p => p.id !== productId));
            } else {
                alert("Failed to delete product");
            }
        } catch (error) {
            alert("Error deleting product");
        }
    };

    const filteredProducts = products.filter(p =>
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.variants.some(v => v.sku?.toLowerCase().includes(search.toLowerCase()))
    );

    if (loading) return <div className="flex justify-center p-8"><Loader2 className="h-8 w-8 animate-spin" /></div>;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Inventory Management</h1>
                <a
                    href="/admin/products/new"
                    className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90"
                >
                    <Plus className="mr-2 h-4 w-4" />
                    Add Product
                </a>
            </div>

            <div className="flex items-center gap-2 bg-card border p-2 rounded-lg shadow-sm max-w-sm">
                <Search className="h-4 w-4 text-muted-foreground" />
                <input
                    placeholder="Search products or SKU..."
                    className="flex-1 bg-transparent outline-none text-sm"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
            </div>

            <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-muted/50">
                        <tr className="text-left">
                            <th className="p-4 font-medium">Product Name</th>
                            <th className="p-4 font-medium">SKU / Variant</th>
                            <th className="p-4 font-medium">Current Stock</th>
                            <th className="p-4 font-medium text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredProducts.map((product) => (
                            product.variants.map((variant, index) => (
                                <tr key={variant.id} className="border-b last:border-0 hover:bg-muted/50">
                                    {index === 0 && (
                                        <td rowSpan={product.variants.length} className="p-4 font-medium align-top bg-muted/5 relative group">
                                            {product.title}
                                            <button
                                                onClick={() => handleDeleteProduct(product.id)}
                                                className="opacity-0 group-hover:opacity-100 transition-opacity absolute top-4 right-4 text-muted-foreground hover:text-destructive p-1 rounded-md hover:bg-muted"
                                                title="Delete Product"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </td>
                                    )}
                                    <td className="p-4">
                                        <div className="flex flex-col">
                                            <span className="font-mono text-xs text-muted-foreground">{variant.sku || "NO-SKU"}</span>
                                            <span>
                                                {variant.color && <span className="mr-2">{variant.color}</span>}
                                                {variant.size && <span>{variant.size}</span>}
                                                {!variant.color && !variant.size && "Standard"}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        {editingId === variant.id ? (
                                            <input
                                                type="number"
                                                className="w-24 rounded-md border border-input px-2 py-1 text-sm"
                                                value={tempStock}
                                                onChange={e => setTempStock(Number(e.target.value))}
                                                autoFocus
                                            />
                                        ) : (
                                            <div className="flex items-center gap-2">
                                                <span className={`font-bold ${variant.stock < 10 ? "text-red-600" : ""}`}>
                                                    {variant.stock}
                                                </span>
                                                {variant.stock < 10 && (
                                                    <span className="inline-flex items-center rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-800">
                                                        <AlertTriangle className="mr-1 h-3 w-3" />
                                                        Low
                                                    </span>
                                                )}
                                            </div>
                                        )}
                                    </td>
                                    <td className="p-4 text-right">
                                        {editingId === variant.id ? (
                                            <button
                                                onClick={() => handleSave(variant.id)}
                                                disabled={saving}
                                                className="inline-flex items-center justify-center rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90"
                                            >
                                                {saving ? <Loader2 className="h-3 w-3 animate-spin" /> : <Save className="h-3 w-3 mr-1" />}
                                                Save
                                            </button>
                                        ) : (
                                            <button
                                                onClick={() => handleEdit(variant)}
                                                className="text-primary hover:underline text-xs font-medium"
                                            >
                                                Adjust Stock
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
