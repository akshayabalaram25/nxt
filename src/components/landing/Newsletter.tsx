"use client";

import { Mail } from "lucide-react";

export default function Newsletter() {
    return (
        <section className="container py-16 md:py-24">
            <div className="bg-primary text-primary-foreground rounded-3xl p-8 md:p-16 flex flex-col lg:flex-row items-center justify-between gap-12">
                <div className="lg:w-1/2">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-4">Stay in the Loop</h2>
                    <p className="text-primary-foreground/80 text-lg mb-8">
                        Subscribe to our newsletter for exclusive deals, new product launches, and tech tips.
                        Plus, get 10% off your first order!
                    </p>

                    <form className="flex flex-col sm:flex-row gap-4 mb-4" onSubmit={(e) => e.preventDefault()}>
                        <div className="relative flex-1">
                            <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full h-12 pl-10 pr-4 rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-white/50"
                            />
                        </div>
                        <button className="h-12 px-8 bg-white text-primary font-bold rounded-lg hover:bg-gray-100 transition-colors">
                            Subscribe
                        </button>
                    </form>
                    <p className="text-xs text-primary-foreground/60">
                        By subscribing, you agree to our Terms & Privacy Policy.
                    </p>
                </div>

                <div className="lg:w-1/2 bg-white/10 p-8 rounded-2xl backdrop-blur-md border border-white/10 w-full">
                    <h3 className="text-xl font-bold mb-4">Download the App</h3>
                    <p className="text-primary-foreground/80 mb-6">Experience the best of NextShop on your mobile device. Exclusive app-only offers await.</p>
                    <div className="flex gap-4">
                        <button className="flex-1 bg-black text-white h-12 rounded-lg flex items-center justify-center font-medium hover:bg-black/80 transition-colors">
                            App Store
                        </button>
                        <button className="flex-1 bg-black text-white h-12 rounded-lg flex items-center justify-center font-medium hover:bg-black/80 transition-colors">
                            Google Play
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
