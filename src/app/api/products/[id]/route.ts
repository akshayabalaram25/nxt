import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
export const dynamic = 'force-dynamic';

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        // Try finding by ID first
        let product = await prisma.product.findUnique({
            where: { id },
            include: { category: true, variants: true },
        });

        // If not found, try slug (assuming the route might be hit with slug or ID)
        // But since this file is [id], sticking to ID is safer. 
        // However, if we want /products/[slug], we can check.
        // Let's assume ID for now as per routing standards, but usually slugs are better for SEO.
        // Logic: check if ID is valid CUID or similar? 
        // Or just query finding by slug if ID lookup fails?

        if (!product) {
            product = await prisma.product.findUnique({
                where: { slug: id },
                include: { category: true, variants: true },
            });
        }

        if (!product) {
            return NextResponse.json({ error: "Product not found" }, { status: 404 });
        }
        return NextResponse.json(product);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch product" }, { status: 500 });
    }
}
