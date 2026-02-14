export default function SalesPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Sales History</h1>
            <div className="rounded-md border">
                <div className="p-4 border-b bg-muted/50 font-medium grid grid-cols-4">
                    <div>Order ID</div>
                    <div>Customer</div>
                    <div>Date</div>
                    <div>Amount</div>
                </div>
                {[1, 2, 3, 4, 5].map(i => (
                    <div key={i} className="p-4 border-b last:border-0 grid grid-cols-4 hover:bg-muted/20 transition-colors">
                        <div className="font-mono text-sm">#ORD-00{i}</div>
                        <div>Customer {i}</div>
                        <div className="text-muted-foreground">Oct {10 + i}, 2024</div>
                        <div className="font-bold">₹{(i * 100 * 85).toLocaleString('en-IN')}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}
