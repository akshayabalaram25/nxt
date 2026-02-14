import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, email, address, city, state, zip, items } = body;

        // Basic Validation
        if (!name || !email || !address || !items || items.length === 0) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        // 1. Calculate Total Server-Side
        let totalPaise = 0;
        // Verify items and prices from DB to prevent tampering would be best practice.
        // For this iteration, we will trust the ID lookup but re-fetch prices.

        const orderItemsData: { productId: string; quantity: number; price_paise: number }[] = [];

        // Transaction to ensure atomicity
        const order = await prisma.$transaction(async (tx) => {

            // Validate Stock and Calculate Real Total
            for (const item of items) {
                const product = await tx.product.findUnique({ where: { id: item.id } });
                if (!product) throw new Error(`Product ${item.id} not found`);

                // If variants involved, check variant stock. 
                // Simplified: We assume standard product or logic handles it. 
                // NOTE: The CartContext sends 'Product'.

                // Check stock (Assuming main product or first variant if simple)
                // For now, let's blindly reduce stock on first variant or main if structure allows.
                // Re-using logic:
                const variants = await tx.productVariant.findMany({ where: { productId: item.id } });
                if (variants.length > 0) {
                    const variant = variants[0]; // Default to first for now
                    if (variant.stock < item.quantity) {
                        throw new Error(`Insufficient stock for ${product.title}`);
                    }
                    // Decrement Stock
                    await tx.productVariant.update({
                        where: { id: variant.id },
                        data: { stock: { decrement: item.quantity } }
                    });
                }

                totalPaise += (product.price_paise * item.quantity);
                orderItemsData.push({
                    productId: product.id,
                    quantity: item.quantity,
                    price_paise: product.price_paise
                });
            }

            // Create Order
            const newOrder = await tx.order.create({
                data: {
                    customerName: name,
                    customerEmail: email,
                    shippingAddress: address,
                    city,
                    state,
                    zip,
                    total_paise: totalPaise,
                    status: "pending", // Default for valid orders
                    items: {
                        create: orderItemsData
                    }
                }
            });

            return newOrder;
        });

        return NextResponse.json(order, { status: 201 });

    } catch (error: any) {
        console.error("Checkout Error:", error);
        return NextResponse.json({ error: error.message || "Checkout failed" }, { status: 500 });
    }
}
