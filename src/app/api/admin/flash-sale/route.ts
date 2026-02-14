import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const flashSale = await prisma.flashSale.findFirst({
            orderBy: { createdAt: 'desc' }
        });
        return NextResponse.json(flashSale || {});
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch flash sale" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Check if exists, update or create
        const existing = await prisma.flashSale.findFirst({
            orderBy: { createdAt: 'desc' }
        });

        let flashSale;
        if (existing) {
            flashSale = await prisma.flashSale.update({
                where: { id: existing.id },
                data: {
                    title: body.title,
                    subtitle: body.subtitle,
                    discountText: body.discountText,
                    targetDate: new Date(body.targetDate),
                    imageUrl: body.imageUrl,
                    isActive: body.isActive,
                    link: body.link
                }
            });
        } else {
            flashSale = await prisma.flashSale.create({
                data: {
                    title: body.title,
                    subtitle: body.subtitle,
                    discountText: body.discountText,
                    targetDate: new Date(body.targetDate),
                    imageUrl: body.imageUrl,
                    isActive: body.isActive,
                    link: body.link || '/shop'
                }
            });
        }

        return NextResponse.json(flashSale);
    } catch (error) {
        console.error("Flash sale update error:", error);
        return NextResponse.json({ error: "Failed to update flash sale" }, { status: 500 });
    }
}
