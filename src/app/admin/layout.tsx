"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ShoppingCart, BarChart3, Receipt, LogOut, Package, Tags, ChevronLeft, ChevronRight, Menu, Timer, FileText, Boxes } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { signOut } from "next-auth/react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const [isCollapsed, setIsCollapsed] = useState(false);

    // Do not show sidebar on login page
    if (pathname === "/admin/login") {
        return <>{children}</>;
    }

    const links = [
        { href: "/admin/dashboard", label: "Overview", icon: LayoutDashboard },
        { href: "/admin/products", label: "Products", icon: Package },
        { href: "/admin/categories", label: "Categories", icon: Tags },
        { href: "/admin/dashboard/pos", label: "POS System", icon: Receipt },
        { href: "/admin/dashboard/sales", label: "Sales History", icon: ShoppingCart },
        { href: "/admin/flash-sale", label: "Flash Sale", icon: Timer },
        { href: "/admin/finance", label: "Finance & Expenses", icon: Receipt },
        { href: "/admin/billing", label: "Billing & Invoices", icon: FileText },
        { href: "/admin/inventory", label: "Inventory", icon: Boxes },
        { href: "/admin/dashboard/analytics", label: "Analytics", icon: BarChart3 },
    ];

    return (
        <div className="flex min-h-screen bg-muted/20">
            <aside
                className={cn(
                    "fixed left-0 top-0 z-40 h-screen border-r bg-background transition-all duration-300 ease-in-out flex flex-col",
                    isCollapsed ? "w-20" : "w-64"
                )}
            >
                <div className={cn("flex h-16 items-center border-b px-4", isCollapsed ? "justify-center" : "justify-between")}>
                    {!isCollapsed && <span className="text-lg font-bold">Admin Portal</span>}
                    <button
                        onClick={() => setIsCollapsed(!isCollapsed)}
                        className="p-2 hover:bg-muted rounded-md transition-colors"
                    >
                        {isCollapsed ? <Menu className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
                    </button>
                </div>

                <nav className="flex-1 space-y-2 p-4">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={cn(
                                "flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors hover:bg-muted hover:text-foreground",
                                (pathname === link.href || pathname.startsWith(link.href + "/"))
                                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                                    : "text-muted-foreground",
                                isCollapsed && "justify-center px-2"
                            )}
                            title={isCollapsed ? link.label : undefined}
                        >
                            <link.icon className={cn("h-5 w-5 flex-shrink-0", isCollapsed ? "h-6 w-6" : "")} />
                            {!isCollapsed && <span>{link.label}</span>}
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t space-y-2">
                    <Link
                        href="/"
                        className={cn(
                            "flex items-center gap-3 rounded-lg border bg-background px-4 py-3 text-sm font-medium hover:bg-muted transition-colors",
                            isCollapsed && "justify-center px-2"
                        )}
                        title="Exit to Store"
                    >
                        <Package className="h-5 w-5 flex-shrink-0" />
                        {!isCollapsed && <span>Storefront</span>}
                    </Link>
                    <button
                        onClick={() => signOut({ callbackUrl: "/" })}
                        className={cn(
                            "flex w-full items-center gap-3 rounded-lg border bg-destructive/10 text-destructive px-4 py-3 text-sm font-medium hover:bg-destructive/20 transition-colors",
                            isCollapsed && "justify-center px-2"
                        )}
                        title="Sign Out"
                    >
                        <LogOut className="h-5 w-5 flex-shrink-0" />
                        {!isCollapsed && <span>Sign Out</span>}
                    </button>
                </div>
            </aside>

            <main
                className={cn(
                    "flex-1 p-8 transition-all duration-300 ease-in-out",
                    isCollapsed ? "pl-28" : "pl-72" // Sidebar width + padding
                )}
            >
                <div className="max-w-6xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
