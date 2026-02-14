export interface Product {
    id: string;
    title: string;
    slug: string;
    description: string;
    price_paise: number;
    compare_at_paise?: number | null;
    images: string; // JSON string
    category?: { name: string; slug: string };
    status?: string;
}

export const products: Product[] = [];
