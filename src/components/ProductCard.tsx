"use client";

import { Product } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import { useCompare } from "@/context/CompareContext";
import Link from "next/link";
import { Plus, Image as ImageIcon, Scale } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatINR } from "@/lib/format";

export default function ProductCard({ product, className }: { product: Product; className?: string }) {
    const { addItem } = useCart();
    const { addToCompare, isInCompare, removeFromCompare } = useCompare();
    const isComparing = isInCompare(product.id);

    const toggleCompare = (e: React.MouseEvent) => {
        e.preventDefault(); // Prevent link navigation
        if (isComparing) {
            removeFromCompare(product.id);
        } else {
            addToCompare(product);
        }
    };

    let imageUrl = "";
    try {
        const images = JSON.parse(product.images);
        if (Array.isArray(images) && images.length > 0) {
            imageUrl = images[0];
        }
    } catch (e) {
        // Fallback or handle string if it's not JSON (legacy)
        if (typeof product.images === 'string' && product.images.startsWith('http')) {
            imageUrl = product.images;
        }
    }

    return (
        <div className={cn("group relative flex flex-col overflow-hidden rounded-lg border bg-card transition-all hover:shadow-lg", className)}>
            <Link href={`/products/${product.id}`} className="relative aspect-square overflow-hidden bg-muted flex items-center justify-center">
                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={product.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                ) : (
                    <ImageIcon className="h-10 w-10 text-muted-foreground" />
                )}
            </Link>
            <div className="flex flex-1 flex-col p-4">
                <Link href={`/products/${product.id}`}>
                    <h3 className="line-clamp-1 font-semibold tracking-tight hover:text-primary transition-colors">{product.title}</h3>
                </Link>
                <div className="flex items-center gap-2 mt-1 mb-2">
                    {product.compare_at_paise && product.compare_at_paise > product.price_paise && (
                        <span className="text-sm text-muted-foreground line-through">
                            {formatINR(product.compare_at_paise)}
                        </span>
                    )}
                    {product.compare_at_paise && product.compare_at_paise > product.price_paise && (
                        <span className="text-xs font-semibold text-green-600">
                            {Math.round(((product.compare_at_paise - product.price_paise) / product.compare_at_paise) * 100)}% OFF
                        </span>
                    )}
                </div>
                <p className="mb-4 mt-1 line-clamp-2 text-sm text-muted-foreground flex-1">{product.description}</p>
                <div className="flex items-center justify-between">
                    <span className="text-lg font-bold">{formatINR(product.price_paise)}</span>
                    <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                        <button
                            onClick={toggleCompare}
                            className={cn(
                                "flex h-8 w-8 items-center justify-center rounded-full shadow-sm transition-colors",
                                isComparing ? "bg-primary text-primary-foreground" : "bg-white text-gray-900 hover:bg-gray-100"
                            )}
                            title={isComparing ? "Remove from Compare" : "Add to Compare"}
                        >
                            <Scale className="h-4 w-4" />
                        </button>
                        <button
                            onClick={(e) => {
                                e.preventDefault();
                                addItem(product);
                            }}
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-900 shadow-sm transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                            title="Add to Cart"
                        >
                            <Plus className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
