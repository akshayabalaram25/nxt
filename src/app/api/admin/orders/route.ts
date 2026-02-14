import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { rupeesToPaise } from "@/lib/format";

const prisma = new PrismaClient();
export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const search = searchParams.get("search") || "";

        const orders = await prisma.order.findMany({
            where: {
                OR: [
                    { id: { contains: search } },
                    { customerName: { contains: search } },
                    { customerEmail: { contains: search } }
                ]
            },
            include: { items: true },
            orderBy: { createdAt: 'desc' }
        });
        return NextResponse.json(orders);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { customerName, customerEmail, items, shippingAddress, city, state, zip, status } = body;

        // 1. Calculate Total
        let totalPaise = 0;
        for (const item of items) {
            totalPaise += Number(item.price_paise) * Number(item.quantity);
        }

        // 2. Create Order Transaction
        const order = await prisma.$transaction(async (tx) => {
            // Create Order
            const newOrder = await tx.order.create({
                data: {
                    customerName,
                    customerEmail: customerEmail || "walk-in@store.com",
                    total_paise: totalPaise,
                    status: status || "paid",
                    shippingAddress,
                    city,
                    state,
                    zip
                }
            });

            // Create Order Items & Update Stock
            for (const item of items) {
                await tx.orderItem.create({
                    data: {
                        orderId: newOrder.id,
                        productId: item.productId,
                        quantity: Number(item.quantity),
                        price_paise: Number(item.price_paise)
                    }
                });

                // Decrement Stock
                // Find variant (assuming standard variant or Need to pass variantId. 
                // For simplicity in manual invoice, we might just reduce from first variant or if variantId passed)
                // If Item has variantId use it, else generic reduction if possible or skip.
                // Assuming manual invoice selects specific Product (and potentially Variant).
                // Let's assume item has variantId for accurate stock control.
                if (item.variantId) {
                    await tx.productVariant.update({
                        where: { id: item.variantId },
                        data: { stock: { decrement: Number(item.quantity) } }
                    });
                } else {
                    // Fallback: reduce from first available variant or just ignore if no variants?
                    // Verify if product has variants
                    const product = await tx.product.findUnique({ where: { id: item.productId }, include: { variants: true } });
                    if (product && product.variants.length > 0) {
                        await tx.productVariant.update({
                            where: { id: product.variants[0].id },
                            data: { stock: { decrement: Number(item.quantity) } }
                        });
                    }
                }
            }
            return newOrder;
        });

        return NextResponse.json(order, { status: 201 });
    } catch (error) {
        console.error("Manual Order Error:", error);
        return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
    }
}
