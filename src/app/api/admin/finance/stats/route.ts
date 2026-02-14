import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const startDate = searchParams.get("startDate");
        const endDate = searchParams.get("endDate");

        const dateFilter: any = {};
        if (startDate && endDate) {
            dateFilter.createdAt = {
                gte: new Date(startDate),
                lte: new Date(endDate)
            };
        }

        // 1. Total Revenue (from Orders)
        const orders = await prisma.order.findMany({
            where: {
                status: { not: 'cancelled' },
                ...dateFilter
            }
        });
        const totalRevenuePaise = orders.reduce((sum, order) => sum + order.total_paise, 0);

        // 2. Total Expenses
        const expenseFilter: any = {};
        if (startDate && endDate) {
            expenseFilter.date = {
                gte: new Date(startDate),
                lte: new Date(endDate)
            };
        }

        const expenses = await prisma.expense.findMany({
            where: expenseFilter
        });
        const totalExpensesPaise = expenses.reduce((sum, exp) => sum + exp.amount_paise, 0);

        // 3. Net Profit
        const netProfitPaise = totalRevenuePaise - totalExpensesPaise;

        return NextResponse.json({
            revenue: totalRevenuePaise / 100,
            expenses: totalExpensesPaise / 100,
            netProfit: netProfitPaise / 100
        });

    } catch (error) {
        console.error("Finance Stats Error:", error);
        return NextResponse.json({ error: "Failed to fetch finance stats" }, { status: 500 });
    }
}
