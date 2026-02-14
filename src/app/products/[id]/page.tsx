import { PrismaClient } from "@prisma/client";
import { notFound } from "next/navigation";
import ProductDetailsClient from "./ProductDetailsClient";

const prisma = new PrismaClient();

export async function generateStaticParams() {
    const products = await prisma.product.findMany({ select: { id: true } });
    return products.map((product: { id: string }) => ({
        id: product.id,
    }));
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    // Try ID first
    let product = await prisma.product.findUnique({
        where: { id },
        include: { category: true }
    });

    if (!product) {
        notFound();
    }

    // Convert to shape expected by client stringifying dates/decimals if needed
    // But basic spread is fine for now if types match
    return <ProductDetailsClient product={product as any} />;
}
