"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = [
    {
        title: "Electronics",
        description: "Latest gadgets and tech.",
        className: "col-span-1 md:col-span-2 row-span-2",
        image: "https://images.unsplash.com/photo-1498049860654-af1a5c5668ba?w=800&q=80",
        href: "/shop?category=electronics"
    },
    {
        title: "Fashion",
        description: "Trending styles.",
        className: "col-span-1",
        image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80",
        href: "/shop?category=fashion"
    },
    {
        title: "Home",
        description: "Comfort meets style.",
        className: "col-span-1",
        image: "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=800&q=80",
        href: "/shop?category=home"
    },
    {
        title: "Accessories",
        description: "Complete your look.",
        className: "col-span-1 md:col-span-2",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
        href: "/shop?category=accessories"
    },
];

export default function BentoGrid() {
    return (
        <section className="container py-16 md:py-24">
            <div className="mb-12 text-center">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Shop by Category</h2>
                <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto">Explore our diverse collection of premium products, curated just for you.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px]">
                {categories.map((category, index) => (
                    <motion.div
                        key={category.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        viewport={{ once: true }}
                        className={cn(
                            "group relative overflow-hidden rounded-2xl bg-muted",
                            category.className
                        )}
                    >
                        <Link href={category.href} className="flex h-full w-full">
                            <div className="absolute inset-0">
                                <img
                                    src={category.image}
                                    alt={category.title}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-70 group-hover:opacity-60"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                            </div>

                            <div className="relative z-10 flex h-full w-full flex-col justify-end p-6">
                                <div className="translate-y-4 transition-transform duration-300 group-hover:translate-y-0">
                                    <div className="flex items-center justify-between mb-2">
                                        <h3 className="text-2xl font-bold text-white">{category.title}</h3>
                                        <div className="opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-white/20 p-2 rounded-full backdrop-blur-sm text-white">
                                            <ArrowUpRight className="h-5 w-5" />
                                        </div>
                                    </div>
                                    <p className="text-white/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                        {category.description}
                                    </p>
                                </div>
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
