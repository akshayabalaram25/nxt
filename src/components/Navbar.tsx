"use client";

import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, Search, Menu, User, LogOut, Heart } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

import { useCompare } from "@/context/CompareContext";

export default function Navbar() {
    const { data: session } = useSession();
    const { items } = useCart();
    const { items: compareItems } = useCompare();
    const [scrolled, setScrolled] = useState(false);
    const [categories, setCategories] = useState<any[]>([]);
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const pathname = usePathname();



    useEffect(() => {
        fetch("/api/categories")
            .then((res) => res.json())
            .then((data) => setCategories(data))
            .catch((err) => console.error(err));
    }, []);

    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState("");

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            router.push(`/shop?q=${encodeURIComponent(searchQuery)}`);
        }
    };

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    if (pathname?.startsWith("/admin")) return null;

    return (
        <header
            className={cn(
                "sticky top-0 z-50 w-full transition-all duration-300",
                scrolled ? "glass-nav border-b" : "bg-transparent"
            )}
        >
            <div className="container flex h-16 items-center justify-between">
                <div className="flex items-center gap-6">
                    <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-tighter">
                        <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground">
                            N
                        </div>
                        <span>NextShop</span>
                    </Link>
                    <nav className="hidden md:flex gap-6 text-sm font-medium text-muted-foreground">
                        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                        <Link href="/shop" className="hover:text-primary transition-colors">Shop</Link>
                        {categories.slice(0, 4).map((cat) => (
                            <Link key={cat.id} href={`/shop?category=${cat.slug}`} className="hover:text-primary transition-colors">
                                {cat.name}
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className="flex items-center gap-4">
                    <form onSubmit={handleSearch} className="relative hidden sm:block">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <input
                            type="search"
                            placeholder="Search products..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="h-9 w-64 rounded-md border border-input bg-transparent px-3 py-1 pl-9 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        />
                    </form>



                    <Link href="/compare" className="relative p-2 hover:bg-accent rounded-full transition-colors mr-1">
                        <div className="relative">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-scale"
                            >
                                <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
                                <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
                                <path d="M7 21h10" />
                                <path d="M12 3v18" />
                                <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
                            </svg>
                            {compareItems.length > 0 && (
                                <span className="absolute -top-2 -right-2 h-4 w-4 flex items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                                    {compareItems.length}
                                </span>
                            )}
                        </div>
                    </Link>

                    <Link href="/cart" className="relative p-2 hover:bg-accent rounded-full transition-colors">
                        <ShoppingBag className="h-5 w-5" />
                        {itemCount > 0 && (
                            <span className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                                {itemCount}
                            </span>
                        )}
                    </Link>

                    {session ? (
                        <div className="flex items-center gap-3 pl-2 border-l border-border">
                            <div className="hidden md:flex flex-col items-end">
                                <span className="text-sm font-medium leading-none">{session.user?.name}</span>
                                <span className="text-xs text-muted-foreground">Member</span>
                            </div>
                            <img
                                src={session.user?.image || ''}
                                alt="User"
                                className="h-8 w-8 rounded-full border border-border"
                            />
                            <button onClick={() => signOut()} className="p-2 hover:bg-destructive/10 hover:text-destructive rounded-full transition-colors">
                                <LogOut className="h-4 w-4" />
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={() => signIn()}
                            className="hidden sm:flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors"
                        >
                            <User className="h-4 w-4" />
                            Sign In
                        </button>
                    )}

                    <button className="md:hidden p-2">
                        <Menu className="h-6 w-6" />
                    </button>
                </div>
            </div>
        </header>
    );
}
