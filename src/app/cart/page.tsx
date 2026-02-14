"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { formatINR } from "@/lib/format";

export default function CartPage() {
    const { items, removeItem, clearCart, totalPaise } = useCart();

    if (items.length === 0) {
        return (
            <main className="container" style={{ padding: '2rem 0', textAlign: 'center' }}>
                <h1>Your Cart is Empty</h1>
                <p>Looks like you haven't added anything yet.</p>
                <Link href="/" style={{
                    display: 'inline-block',
                    marginTop: '1rem',
                    color: 'var(--primary)',
                    textDecoration: 'underline'
                }}>
                    Start Shopping
                </Link>
            </main>
        );
    }

    return (
        <main className="container" style={{ padding: '2rem 0' }}>
            <h1 style={{ marginBottom: '2rem' }}>Your Cart</h1>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {items.map(item => {
                    let imageUrl = "";
                    try {
                        const images = JSON.parse(item.images);
                        if (Array.isArray(images) && images.length > 0) imageUrl = images[0];
                    } catch (e) {
                        if (typeof item.images === 'string') imageUrl = item.images;
                    }

                    return (
                        <div key={item.id} style={{
                            display: 'flex',
                            gap: '1rem',
                            padding: '1rem',
                            border: '1px solid var(--border)',
                            borderRadius: 'var(--radius)',
                            alignItems: 'center'
                        }}>
                            {imageUrl ? (
                                <img src={imageUrl} alt={item.title} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: 'var(--radius)' }} />
                            ) : (
                                <div style={{ width: '80px', height: '80px', background: '#ccc', borderRadius: 'var(--radius)' }}></div>
                            )}
                            <div style={{ flex: 1 }}>
                                <h3 style={{ marginBottom: '0.25rem' }}>{item.title}</h3>
                                <p style={{ color: 'var(--secondary)' }}>{formatINR(item.price_paise)} each</p>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <span style={{ fontWeight: 'bold' }}>x{item.quantity}</span>
                                <button
                                    onClick={() => removeItem(item.id)}
                                    style={{ color: 'red', fontSize: '0.875rem' }}
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    )
                })}
            </div>

            <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                <button
                    onClick={() => clearCart()}
                    style={{ color: 'var(--secondary)' }}
                >
                    Clear Cart
                </button>
                <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Total: <span style={{ fontWeight: 'bold' }}>{formatINR(totalPaise)}</span></p>
                    <button style={{
                        background: 'var(--primary)',
                        color: 'white',
                        padding: '0.75rem 2rem',
                        borderRadius: 'var(--radius)',
                        fontSize: '1rem',
                        fontWeight: 'bold'
                    }}>
                        <Link href="/checkout" style={{ color: 'white', textDecoration: 'none' }}>Checkout</Link>
                    </button>
                </div>
            </div>
        </main>
    );
}
