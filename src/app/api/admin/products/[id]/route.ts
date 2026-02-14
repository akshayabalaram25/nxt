import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { rupeesToPaise } from "@/lib/format";

const prisma = new PrismaClient();
export const dynamic = 'force-dynamic';

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const product = await prisma.product.findUnique({
            where: { id },
            include: { category: true, variants: true },
        });
        if (!product) {
            return NextResponse.json({ error: "Product not found" }, { status: 404 });
        }
        return NextResponse.json(product);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch product" }, { status: 500 });
    }
}

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();
        const {
            price,
            compareAtPrice,
            ...otherData
        } = body;

        const updateData: any = { ...otherData };

        if (price !== undefined) {
            updateData.price_paise = rupeesToPaise(Number(price));
        }
        if (compareAtPrice !== undefined) {
            updateData.compare_at_paise = compareAtPrice ? rupeesToPaise(Number(compareAtPrice)) : null;
        }
        if (body.images) {
            updateData.images = JSON.stringify(body.images);
        }

        const product = await prisma.product.update({
            where: { id },
            data: updateData,
        });
        return NextResponse.json(product);
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        await prisma.product.delete({
            where: { id },
        });
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
    }
}
