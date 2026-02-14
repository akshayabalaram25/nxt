"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { Product } from "@/lib/products";

interface CompareContextType {
    items: Product[];
    addToCompare: (product: Product) => void;
    removeFromCompare: (id: string) => void;
    clearCompare: () => void;
    isInCompare: (id: string) => boolean;
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

export function CompareProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<Product[]>([]);

    // Load from local storage on mount
    useEffect(() => {
        const saved = localStorage.getItem('compare');
        if (saved) {
            try {
                setItems(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to parse compare data", e);
            }
        }
    }, []);

    // Save to local storage on change
    useEffect(() => {
        localStorage.setItem('compare', JSON.stringify(items));
    }, [items]);

    const addToCompare = (product: Product) => {
        setItems(current => {
            if (current.find(item => item.id === product.id)) return current;
            if (current.length >= 4) {
                alert("You can compare up to 4 products at a time.");
                return current;
            }
            return [...current, product];
        });
    };

    const removeFromCompare = (id: string) => {
        setItems(current => current.filter(item => item.id !== id));
    };

    const clearCompare = () => setItems([]);

    const isInCompare = (id: string) => {
        return items.some(item => item.id === id);
    };

    return (
        <CompareContext.Provider value={{ items, addToCompare, removeFromCompare, clearCompare, isInCompare }}>
            {children}
        </CompareContext.Provider>
    );
}

export function useCompare() {
    const context = useContext(CompareContext);
    if (context === undefined) {
        throw new Error("useCompare must be used within a CompareProvider");
    }
    return context;
}
