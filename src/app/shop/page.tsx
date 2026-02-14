"use client";

import { useState, useEffect, Suspense } from "react";
import ProductCard from "@/components/ProductCard";
import { useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { Product } from "@/lib/products";

function ProductGrid() {
    const searchParams = useSearchParams();
    const query = searchParams.get("q") || "";
    const categoryQuery = searchParams.get("category") || "";

    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        const params = new URLSearchParams();
        if (query) params.append("q", query);
        if (categoryQuery) params.append("category", categoryQuery);

        fetch(`/api/products?${params.toString()}`)
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) {
                    setProducts(data);
                } else {
                    setProducts([]);
                }
            })
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, [query, categoryQuery]);

    if (loading) {
        return (
            <div className="flex h-[50vh] items-center justify-center col-span-full">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {products.length > 0 ? (
                products.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))
            ) : (
                <div className="col-span-full text-center py-12">
                    <p className="text-muted-foreground text-lg">No products found.</p>
                </div>
            )}
        </div>
    );
}

export default function ShopPage() {
    return (
        <main className="container py-12 md:py-16">
            <div className="mb-12 text-center">
                <h1 className="text-4xl font-bold tracking-tight mb-4">Shop All Products</h1>
                <p className="text-muted-foreground max-w-2xl mx-auto">Explore our premium collection of high-quality items designed for your lifestyle.</p>
            </div>

            <Suspense fallback={<div className="flex justify-center"><Loader2 className="animate-spin" /></div>}>
                <ProductGrid />
            </Suspense>
        </main>
    );
}
