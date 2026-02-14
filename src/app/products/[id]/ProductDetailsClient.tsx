"use client";

import { Product } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

import { formatINR } from "@/lib/format";

export default function ProductDetailsClient({ product }: { product: Product }) {
    const { addItem } = useCart();

    let imageUrl = "";
    try {
        const images = JSON.parse(product.images);
        if (Array.isArray(images) && images.length > 0) imageUrl = images[0];
    } catch (e) {
        if (typeof product.images === 'string') imageUrl = product.images;
    }

    return (
        <main className="container" style={{ padding: '2rem 0' }}>
            <Link href="/" style={{ color: 'var(--secondary)', marginBottom: '1rem', display: 'inline-block' }}>
                &larr; Back to Products
            </Link>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '1rem' }}>
                <div style={{ background: '#f0f0f0', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
                    {imageUrl ? (
                        <img
                            src={imageUrl}
                            alt={product.title}
                            style={{ width: '100%', height: 'auto', display: 'block' }}
                        />
                    ) : (
                        <div style={{ width: '100%', height: '400px', background: '#ccc' }}></div>
                    )}
                </div>
                <div>
                    <h1 style={{ marginBottom: '1rem', fontSize: '2.5rem' }}>{product.title}</h1>
                    <p style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>{formatINR(product.price_paise)}</p>
                    <p style={{ lineHeight: '1.6', marginBottom: '2rem', color: 'var(--secondary)' }}>
                        {product.description}
                        <br /><br />
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    </p>
                    <button
                        onClick={() => addItem(product)}
                        style={{
                            background: 'var(--primary)',
                            color: 'white',
                            padding: '1rem 2rem',
                            borderRadius: 'var(--radius)',
                            fontSize: '1.125rem',
                            fontWeight: 'bold',
                            width: '100%'
                        }}
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </main>
    );
}
