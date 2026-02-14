"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Product } from "@/lib/products";
import { useRef } from "react";

export default function HeroSection({ featuredProduct }: { featuredProduct?: Product }) {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start start", "end start"]
    });

    const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section ref={targetRef} className="relative overflow-hidden pt-16 md:pt-20 lg:pt-24 pb-16 md:pb-20 lg:pb-32">
            {/* Background with animated gradient */}
            <div className="absolute inset-0 -z-10 hero-gradient opacity-60 dark:opacity-40" />
            <div className="absolute inset-0 -z-10 bg-[url('/grid-pattern.svg')] opacity-10 bg-[length:40px_40px]" />

            <div className="container flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                {/* Text Content */}
                <div className="flex-1 text-center lg:text-left">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium text-secondary-foreground backdrop-blur-sm mb-6">
                            <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
                            New Collection Available
                        </div>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-[1.1] mb-6">
                            Experience the Future of <span className="text-primary">Premium Sound</span>
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                            Immerse yourself in crystal-clear audio with our latest noise-cancelling technology.
                            Designed for audiophiles, built for perfection.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
                            <Link
                                href="/shop"
                                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                            >
                                Shop New Arrivals
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                            <Link
                                href="/categories"
                                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-input bg-background/50 backdrop-blur-sm px-8 py-3 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                            >
                                Explore Categories
                            </Link>
                        </div>

                        {/* Trust Badges */}
                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                                <CheckCircle2 className="h-4 w-4 text-primary" />
                                <span>Free Shipping</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <CheckCircle2 className="h-4 w-4 text-primary" />
                                <span>30-Day Returns</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <CheckCircle2 className="h-4 w-4 text-primary" />
                                <span>Secure Checkout</span>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Visual Content (3D Cards) */}
                <div className="flex-1 w-full max-w-[500px] lg:max-w-none relative">
                    <motion.div
                        style={{ scale, opacity }}
                        initial={{ opacity: 0, rotate: -5 }}
                        animate={{ opacity: 1, rotate: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="relative z-10 rounded-2xl border bg-card/50 backdrop-blur-xl shadow-2xl overflow-hidden p-6"
                    >
                        <div className="aspect-[4/3] rounded-lg bg-muted/50 overflow-hidden mb-4 relative">
                            {featuredProduct ? (
                                (() => {
                                    let img = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80";
                                    try {
                                        const images = JSON.parse(featuredProduct.images);
                                        if (Array.isArray(images) && images.length > 0) img = images[0];
                                    } catch (e) { }

                                    return (
                                        <img
                                            src={img}
                                            alt={featuredProduct.title}
                                            className="w-full h-full object-cover"
                                        />
                                    );
                                })()
                            ) : (
                                <img
                                    src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80"
                                    alt="Hero Product"
                                    className="w-full h-full object-cover"
                                />
                            )}
                            <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-bold">
                                {featuredProduct ? new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(featuredProduct.price_paise / 100) : "₹19,999"}
                            </div>
                        </div>
                        <h3 className="text-2xl font-bold mb-2">{featuredProduct?.title || "Wireless Noise Cancelling"}</h3>
                        <div className="flex items-center gap-2">
                            <div className="flex -space-x-2">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="h-8 w-8 rounded-full border-2 border-background bg-muted" />
                                ))}
                            </div>
                            <span className="text-sm text-muted-foreground">+2.4k Happy Customers</span>
                        </div>
                    </motion.div>

                    {/* Decor Elements */}
                    <div className="absolute -top-10 -right-10 h-64 w-64 bg-primary/20 rounded-full blur-3xl -z-10" />
                    <div className="absolute -bottom-10 -left-10 h-64 w-64 bg-blue-500/20 rounded-full blur-3xl -z-10" />
                </div>
            </div>
        </section>
    );
}
