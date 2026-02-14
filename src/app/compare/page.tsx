"use client";

import { useCompare } from "@/context/CompareContext";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/lib/format";
import Link from "next/link";
import { Trash2, ShoppingBag, ArrowLeft } from "lucide-react";

export default function ComparePage() {
    const { items, removeFromCompare, clearCompare } = useCompare();
    const { addItem } = useCart();

    if (items.length === 0) {
        return (
            <div className="container min-h-[60vh] flex flex-col items-center justify-center gap-4 text-center">
                <h1 className="text-3xl font-bold">Compare Products</h1>
                <p className="text-muted-foreground">You haven't added any products to compare yet.</p>
                <Link href="/shop" className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Browse Products
                </Link>
            </div>
        );
    }

    return (
        <div className="container py-8 space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Compare Products</h1>
                    <p className="text-muted-foreground mt-2">Comparing {items.length} products</p>
                </div>
                <button
                    onClick={clearCompare}
                    className="text-sm text-destructive hover:underline"
                >
                    Clear All
                </button>
            </div>

            <div className="overflow-x-auto rounded-lg border bg-card shadow-sm">
                <table className="w-full text-sm text-left">
                    <thead>
                        <tr className="border-b bg-muted/50">
                            <th className="p-4 w-48 font-medium">Product</th>
                            {items.map(product => (
                                <th key={product.id} className="p-4 min-w-[250px] align-top">
                                    <div className="flex justify-between items-start gap-2">
                                        <Link href={`/products/${product.id}`} className="hover:underline line-clamp-2">
                                            {product.title}
                                        </Link>
                                        <button
                                            onClick={() => removeFromCompare(product.id)}
                                            className="text-muted-foreground hover:text-destructive"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        <tr>
                            <td className="p-4 font-medium bg-muted/20">Image</td>
                            {items.map(product => {
                                let img = "";
                                try {
                                    const images = JSON.parse(product.images);
                                    img = images[0];
                                } catch (e) { }
                                return (
                                    <td key={product.id} className="p-4">
                                        <div className="aspect-square w-32 rounded-md bg-muted overflow-hidden relative mx-auto">
                                            {img && <img src={img} alt="" className="w-full h-full object-cover" />}
                                        </div>
                                    </td>
                                );
                            })}
                        </tr>
                        <tr>
                            <td className="p-4 font-medium bg-muted/20">Price</td>
                            {items.map(product => (
                                <td key={product.id} className="p-4 font-bold text-lg">
                                    {formatINR(product.price_paise)}
                                </td>
                            ))}
                        </tr>
                        <tr>
                            <td className="p-4 font-medium bg-muted/20">Category</td>
                            {items.map(product => (
                                <td key={product.id} className="p-4">
                                    {product.category?.name || '-'}
                                </td>
                            ))}
                        </tr>
                        <tr>
                            <td className="p-4 font-medium bg-muted/20">Description</td>
                            {items.map(product => (
                                <td key={product.id} className="p-4 text-muted-foreground">
                                    <p className="line-clamp-4">{product.description}</p>
                                </td>
                            ))}
                        </tr>
                        <tr>
                            <td className="p-4 font-medium bg-muted/20">Action</td>
                            {items.map(product => (
                                <td key={product.id} className="p-4">
                                    <button
                                        onClick={() => addItem(product)}
                                        className="w-full inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
                                    >
                                        <ShoppingBag className="mr-2 h-4 w-4" />
                                        Add to Cart
                                    </button>
                                </td>
                            ))}
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}
