import { PrismaClient } from "@prisma/client";
import { formatCurrency } from "@/lib/format";
import { Printer } from "lucide-react";

const prisma = new PrismaClient();
export const dynamic = 'force-dynamic';

export default async function InvoicePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const order = await prisma.order.findUnique({
        where: { id },
        include: { items: { include: { product: true } } }
    });

    if (!order) return <div>Invoice not found</div>;

    const invoiceDate = new Date(order.createdAt).toLocaleDateString("en-IN", {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    return (
        <div className="max-w-3xl mx-auto bg-white p-8 min-h-screen text-black">
            {/* Header */}
            <div className="flex justify-between items-start border-b pb-8 mb-8">
                <div>
                    <h1 className="text-4xl font-bold text-gray-900">INVOICE</h1>
                    <p className="text-gray-500 mt-1">Order #{order.id.slice(-6).toUpperCase()}</p>
                </div>
                <div className="text-right">
                    <h2 className="text-xl font-bold">TechStore India</h2>
                    <p className="text-sm text-gray-600">123, Tech Park, Sector 5</p>
                    <p className="text-sm text-gray-600">Bangalore, Karnataka - 560001</p>
                    <p className="text-sm text-gray-600">GSTIN: 29AAAAA0000A1Z5</p>
                </div>
            </div>

            {/* Bill To & Details */}
            <div className="flex justify-between mb-12">
                <div>
                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Bill To</h3>
                    <p className="font-bold">{order.customerName}</p>
                    <p className="text-gray-600">{order.customerEmail}</p>
                    {order.shippingAddress && (
                        <div className="mt-2 text-sm text-gray-600 max-w-[200px]">
                            {/* Assuming address is stored as JSON or simple string */}
                            {order.shippingAddress} <br />
                            {order.city}, {order.state} - {order.zip}
                        </div>
                    )}
                </div>
                <div className="text-right">
                    <div className="mb-2">
                        <span className="text-sm font-bold text-gray-500 uppercase tracking-wider block">Invoice Date</span>
                        <span>{invoiceDate}</span>
                    </div>
                    <div>
                        <span className="text-sm font-bold text-gray-500 uppercase tracking-wider block">Payment Status</span>
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-bold ${order.status === 'delivered' || order.status === 'paid' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                            }`}>
                            {order.status.toUpperCase()}
                        </span>
                    </div>
                </div>
            </div>

            {/* Line Items */}
            <table className="w-full mb-12">
                <thead>
                    <tr className="border-b-2 border-gray-200">
                        <th className="text-left py-3 font-bold text-gray-600">Item Description</th>
                        <th className="text-center py-3 font-bold text-gray-600">Qty</th>
                        <th className="text-right py-3 font-bold text-gray-600">Price</th>
                        <th className="text-right py-3 font-bold text-gray-600">Total</th>
                    </tr>
                </thead>
                <tbody>
                    {order.items.map((item) => (
                        <tr key={item.id} className="border-b border-gray-100">
                            <td className="py-4">
                                <p className="font-bold text-gray-800">{item.product.title}</p>
                                <p className="text-xs text-gray-500">SKU: {item.product.slug}</p>
                            </td>
                            <td className="text-center py-4">{item.quantity}</td>
                            <td className="text-right py-4">{formatCurrency(item.price_paise)}</td>
                            <td className="text-right py-4 font-bold">{formatCurrency(item.price_paise * item.quantity)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Totals */}
            <div className="flex justify-end mb-12">
                <div className="w-64">
                    <div className="flex justify-between py-2 border-b">
                        <span className="font-bold text-gray-600">Subtotal</span>
                        <span className="font-bold">{formatCurrency(order.total_paise)}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                        <span className="font-bold text-gray-600">Tax (18%)</span>
                        <span className="text-gray-600">Included</span>
                    </div>
                    <div className="flex justify-between py-4 border-b-2 border-gray-900">
                        <span className="text-xl font-bold">Total</span>
                        <span className="text-xl font-bold text-primary">{formatCurrency(order.total_paise)}</span>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="border-t pt-8 text-center text-gray-500 text-sm">
                <p>Thank you for your business!</p>
                <p>For any queries, contact support@techstore.in</p>
            </div>

            {/* Print Button (Client-side trigger logic would be ideal, but standard browser print is fine) */}
            <div className="print:hidden fixed bottom-8 right-8">
                <button
                    onClick={() => window.print()}
                    className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-full shadow-lg hover:bg-blue-700 transition-colors font-bold"
                // This is a server component, so we need a tiny client wrapper or just use standard browser shortcut
                // Since I can't add onClick here easily without 'use client', I'll wrap the button in a script or just let user use Cmd+P
                >
                    <script dangerouslySetInnerHTML={{
                        __html: `
                        document.currentScript.parentElement.onclick = () => window.print();
                    `}} />
                    <Printer className="h-5 w-5" />
                    Print Invoice
                </button>
            </div>
        </div>
    );
}
