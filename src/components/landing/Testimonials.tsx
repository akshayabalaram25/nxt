"use client";

import { Star } from "lucide-react";

const testimonials = [
    {
        name: "Alex Johnson",
        role: "Verified Buyer",
        content: "The quality of the headphones is absolutely unmatched. Shipping was incredibly fast too!",
        rating: 5,
        image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&q=80"
    },
    {
        name: "Sarah Williams",
        role: "Tech Enthusiast",
        content: "I've tried many mechanical keyboards, but this one feels premium in every way. Highly recommend.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80"
    },
    {
        name: "Michael Brown",
        role: "Professional Photographer",
        content: "Great customer service and the camera gear is top-notch. Will definitely buy again.",
        rating: 4,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80"
    }
];

const brands = ["TechCrunch", "TheVerge", "Wired", "Forbes", "Engadget"];

export default function Testimonials() {
    return (
        <section className="container py-16 md:py-24 bg-muted/30">
            {/* Brand Strip */}
            <div className="mb-20">
                <p className="text-center text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-8">Trusted by industry leaders</p>
                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                    {brands.map(brand => (
                        <span key={brand} className="text-xl md:text-2xl font-bold">{brand}</span>
                    ))}
                </div>
            </div>

            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">What Our Customers Say</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {testimonials.map((t, i) => (
                    <div key={i} className="bg-background border rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex gap-1 mb-4 text-yellow-500">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`h-4 w-4 ${i < t.rating ? "fill-current" : "text-gray-300"}`} />
                            ))}
                        </div>
                        <p className="text-muted-foreground mb-6 leading-relaxed">"{t.content}"</p>
                        <div className="flex items-center gap-4">
                            <img src={t.image} alt={t.name} className="h-10 w-10 rounded-full object-cover" />
                            <div className="text-left">
                                <p className="font-semibold text-sm">{t.name}</p>
                                <p className="text-xs text-muted-foreground">{t.role}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
