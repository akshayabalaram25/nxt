"use client";

import { Product } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function FeaturedProducts({ products }: { products: Product[] }) {
    return (
        <section className="container py-16 md:py-24">
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold tracking-tighter">New Arrivals</h2>
                <Link href="/shop" className="group flex items-center text-sm font-medium hover:text-primary transition-colors">
                    View All
                    <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.slice(0, 4).map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </section>
    );
}
