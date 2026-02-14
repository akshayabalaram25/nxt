import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const categorySlug = searchParams.get("category");
    const query = searchParams.get("q");

    try {
        const whereClause: any = {
            status: 'active'
        };

        if (categorySlug) {
            whereClause.category = { slug: categorySlug };
        }

        if (query) {
            whereClause.OR = [
                { title: { contains: query } }, // SQLite contains is case-sensitive by default usually, but Prisma mimics ILIKE often? No, Prisma + SQLite is case-insensitive for contains since 2.12? No, usually insensitive.
                { description: { contains: query } }
            ];
        }

        const products = await prisma.product.findMany({
            where: whereClause,
            include: { category: true },
            orderBy: { createdAt: 'desc' },
        });
        return NextResponse.json(products);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
    }
}
