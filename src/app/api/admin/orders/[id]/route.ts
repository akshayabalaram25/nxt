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
        const order = await prisma.order.findUnique({
            where: { id },
            include: { items: { include: { product: true } } }
        });
        if (!order) return NextResponse.json({ error: "Not found" }, { status: 404 });
        return NextResponse.json(order);
    } catch (error) {
        return NextResponse.json({ error: "Fetch failed" }, { status: 500 });
    }
}

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();
        const { customerName, customerEmail, shippingAddress, city, state, zip } = body;

        const order = await prisma.order.update({
            where: { id },
            data: {
                customerName,
                customerEmail,
                shippingAddress,
                city,
                state,
                zip
            }
        });

        return NextResponse.json(order);
    } catch (error) {
        return NextResponse.json({ error: "Update failed" }, { status: 500 });
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        // Return Stock logic
        const order = await prisma.order.findUnique({
            where: { id },
            include: { items: true }
        });

        if (order) {
            await prisma.$transaction(async (tx) => {
                for (const item of order.items) {
                    // Try to find a variant to restock. 
                    const product = await tx.product.findUnique({ where: { id: item.productId }, include: { variants: true } });
                    if (product && product.variants.length > 0) {
                        // Ideally we stored variantId in OrderItem. 
                        // Note: Current Schema OrderItem doesn't have variantId. 
                        // We will restock the first variant as best effort or we need Schema update.
                        // Proceeding with Best Effort (Restock first variant).
                        await tx.productVariant.update({
                            where: { id: product.variants[0].id },
                            data: { stock: { increment: item.quantity } }
                        });
                    }
                }
                await tx.order.delete({ where: { id } });
            });
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: "Delete failed" }, { status: 500 });
    }
}
