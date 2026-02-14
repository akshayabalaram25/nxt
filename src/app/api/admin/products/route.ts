import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { rupeesToPaise } from "@/lib/format";

const prisma = new PrismaClient();
export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const products = await prisma.product.findMany({
            include: { category: true, variants: true },
            orderBy: { createdAt: 'desc' },
        });
        return NextResponse.json(products);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const {
            title,
            slug,
            description,
            price, // in Rupees
            compareAtPrice, // in Rupees
            categoryId,
            status,
            images,
            tags,
            isFeatured,
            isBestSeller,
            isNew
        } = body;

        // Validation
        if (!title || !slug || !price) {
            return NextResponse.json({ error: "Title, Slug, and Price are required" }, { status: 400 });
        }

        const price_paise = rupeesToPaise(Number(price));
        const compare_at_paise = compareAtPrice ? rupeesToPaise(Number(compareAtPrice)) : null;

        const product = await prisma.product.create({
            data: {
                title,
                slug,
                description: description || "",
                price_paise,
                compare_at_paise,
                categoryId: categoryId || null,
                status: status || "draft",
                images: JSON.stringify(images || []),
                tags: tags || "",
                isFeatured: isFeatured || false,
                isBestSeller: isBestSeller || false,
                isNew: isNew || false,
            },
            include: { category: true },
        });

        // Create default variant if none provided (simplified for now)
        // In a real app, we might handle variants creation here too
        await prisma.productVariant.create({
            data: {
                productId: product.id,
                sku: `${slug}-STD`,
                price_paise: price_paise,
                stock: 0,
            }
        });

        return NextResponse.json(product, { status: 201 });
    } catch (error) {
        console.error("Error creating product:", error);
        return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
    }
}
