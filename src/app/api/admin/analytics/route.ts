import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const startDate = searchParams.get("startDate");
        const endDate = searchParams.get("endDate");

        const whereClause: any = {
            status: { not: 'cancelled' } // Only count valid sales
        };

        if (startDate && endDate) {
            whereClause.createdAt = {
                gte: new Date(startDate),
                lte: new Date(endDate)
            };
        }

        // Fetch Orders
        const orders = await prisma.order.findMany({
            where: whereClause,
            include: { items: true },
            orderBy: { createdAt: 'asc' }
        });

        // 1. Total Revenue & Count
        const totalRevenue = orders.reduce((acc, order) => acc + order.total_paise, 0);
        const totalOrders = orders.length;

        // 2. Sales Over Time (Group by Date)
        const salesByDate: Record<string, number> = {};
        orders.forEach(order => {
            const date = new Date(order.createdAt).toISOString().split('T')[0];
            salesByDate[date] = (salesByDate[date] || 0) + order.total_paise;
        });

        const chartData = Object.keys(salesByDate).map(date => ({
            date,
            sales: salesByDate[date] / 100 // Convert to rupees
        }));

        // 3. Geographic Distribution (Group by State)
        const salesByState: Record<string, number> = {};
        orders.forEach(order => {
            const state = order.state || "Unknown";
            salesByState[state] = (salesByState[state] || 0) + 1; // Counting orders per state
        });

        const geoData = Object.keys(salesByState).map(state => ({
            name: state,
            value: salesByState[state]
        })).sort((a, b) => b.value - a.value);

        return NextResponse.json({
            totalRevenue,
            totalOrders,
            chartData,
            geoData
        });

    } catch (error) {
        console.error("Analytics Error:", error);
        return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 });
    }
}
