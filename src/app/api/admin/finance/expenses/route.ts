import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { rupeesToPaise } from "@/lib/format";

const prisma = new PrismaClient();
export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const expenses = await prisma.expense.findMany({
            orderBy: { date: 'desc' }
        });
        return NextResponse.json(expenses);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch expenses" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { description, amount, category, date } = body;

        const expense = await prisma.expense.create({
            data: {
                description,
                amount_paise: rupeesToPaise(Number(amount)),
                category,
                date: new Date(date)
            }
        });

        return NextResponse.json(expense, { status: 201 });
    } catch (error) {
        console.error("Expense Create Error:", error);
        return NextResponse.json({ error: "Failed to create expense" }, { status: 500 });
    }
}
