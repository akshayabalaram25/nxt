"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";

interface FlashSale {
    id: string;
    title: string;
    subtitle: string;
    discountText: string;
    targetDate: string;
    imageUrl: string;
    link: string;
    isActive: boolean;
}

export default function PromoBanner() {
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    const [flashSale, setFlashSale] = useState<FlashSale | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/admin/flash-sale")
            .then(res => res.json())
            .then(data => {
                if (data && data.isActive) {
                    setFlashSale(data);
                }
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch flash sale", err);
                setLoading(false);
            });
    }, []);

    useEffect(() => {
        if (!flashSale?.targetDate) return;

        const targetDate = new Date(flashSale.targetDate);
        const interval = setInterval(() => {
            const now = new Date();
            const difference = targetDate.getTime() - now.getTime();

            if (difference <= 0) {
                clearInterval(interval);
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
                return;
            }

            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
            const minutes = Math.floor((difference / 1000 / 60) % 60);
            const seconds = Math.floor((difference / 1000) % 60);

            setTimeLeft({ days, hours, minutes, seconds });
        }, 1000);

        return () => clearInterval(interval);
    }, [flashSale]);

    if (loading) return null; // Or a skeleton if preferred, but usually cleaner to hide until ready
    if (!flashSale || !flashSale.isActive) return null;

    return (
        <section className="relative overflow-hidden py-24 my-16 bg-black text-white">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src={flashSale.imageUrl || "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1600&q=80"}
                    alt="Promo Background"
                    className="w-full h-full object-cover opacity-40 blur-sm scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
            </div>

            <div className="container relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
                <div className="max-w-xl">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block px-3 py-1 mb-4 text-xs font-bold uppercase tracking-widest text-primary-foreground bg-primary rounded-full"
                    >
                        {flashSale.discountText || "Limited Time Offer"}
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-6"
                    >
                        {flashSale.title}
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        viewport={{ once: true }}
                        className="text-lg text-gray-300 mb-8"
                    >
                        {flashSale.subtitle}
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        viewport={{ once: true }}
                    >
                        <Link
                            href={flashSale.link || "/shop"}
                            className="inline-flex h-12 items-center justify-center rounded-full bg-white text-black px-8 text-sm font-bold transition-colors hover:bg-gray-200"
                        >
                            Shop the Sale
                        </Link>
                    </motion.div>
                </div>

                {/* Countdown Timer */}
                <div className="grid grid-cols-4 gap-4 text-center">
                    {[
                        { label: "Days", value: timeLeft.days },
                        { label: "Hours", value: timeLeft.hours },
                        { label: "Mins", value: timeLeft.minutes },
                        { label: "Secs", value: timeLeft.seconds }
                    ].map((item, i) => (
                        <div key={i} className="flex flex-col p-4 bg-white/10 backdrop-blur-md rounded-lg border border-white/20 min-w-[80px]">
                            <span className="text-3xl font-bold font-mono">{item.value.toString().padStart(2, '0')}</span>
                            <span className="text-xs uppercase tracking-wider text-gray-400 mt-1">{item.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
