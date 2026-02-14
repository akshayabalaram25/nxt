"use client";

import { motion } from "framer-motion";
import { Truck, ShieldCheck, Clock, Headphones } from "lucide-react";

const features = [
    {
        icon: Truck,
        title: "Free Worldwide Shipping",
        description: "On all orders over $50. No hidden fees."
    },
    {
        icon: ShieldCheck,
        title: "Secure Payment",
        description: "100% secure payment with 256-bit SSL encryption."
    },
    {
        icon: Clock,
        title: "Fast Delivery",
        description: "Get your products delivered within 2-3 business days."
    },
    {
        icon: Headphones,
        title: "24/7 Support",
        description: "Dedicated support team ready to help you anytime."
    }
];

export default function WhyUs() {
    return (
        <section className="bg-secondary/30 py-16 md:py-24">
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="flex flex-col items-center text-center p-6 bg-background rounded-2xl shadow-sm border hover:shadow-md transition-shadow"
                        >
                            <div className="mb-4 p-3 bg-primary/10 rounded-full text-primary">
                                <feature.icon className="h-8 w-8" />
                            </div>
                            <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                            <p className="text-muted-foreground text-sm">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
