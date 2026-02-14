"use client";

import { useState, useEffect } from "react";
import { Loader2, Save, Calendar } from "lucide-react";
import { useRouter } from "next/navigation";

export default function FlashSalePage() {
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        title: "Midnight Flash Sale",
        subtitle: "Don't miss out on these exclusive deals before time runs out.",
        discountText: "Get up to 50% off",
        targetDate: "",
        imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1600&q=80",
        link: "/shop",
        isActive: true
    });

    useEffect(() => {
        fetch("/api/admin/flash-sale")
            .then(res => res.json())
            .then(data => {
                if (data.id) {
                    setFormData({
                        title: data.title,
                        subtitle: data.subtitle || "",
                        discountText: data.discountText,
                        targetDate: data.targetDate ? new Date(data.targetDate).toISOString().slice(0, 16) : "",
                        imageUrl: data.imageUrl || "",
                        link: data.link || "/shop",
                        isActive: data.isActive
                    });
                } else {
                    // Set default target date to 2 days from now
                    const date = new Date();
                    date.setDate(date.getDate() + 2);
                    setFormData(prev => ({
                        ...prev,
                        targetDate: date.toISOString().slice(0, 16)
                    }));
                }
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            const res = await fetch("/api/admin/flash-sale", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                alert("Flash Sale updated successfully!");
                router.refresh();
            } else {
                throw new Error("Failed to save");
            }
        } catch (error) {
            alert("Error saving flash sale settings");
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="flex justify-center p-8"><Loader2 className="h-8 w-8 animate-spin" /></div>;

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Flash Sale Management</h1>
                <p className="text-muted-foreground">Manage the homepage countdown timer and promotional banner.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 border p-6 rounded-lg bg-card">
                <div className="flex items-center justify-between p-4 border rounded-lg bg-muted/50">
                    <div>
                        <h3 className="font-medium">Activate Flash Sale</h3>
                        <p className="text-sm text-muted-foreground">Show or hide the banner on the homepage</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input
                            type="checkbox"
                            checked={formData.isActive}
                            onChange={e => setFormData({ ...formData, isActive: e.target.checked })}
                            className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Title</label>
                        <input
                            type="text"
                            value={formData.title}
                            onChange={e => setFormData({ ...formData, title: e.target.value })}
                            required
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Discount Text</label>
                        <input
                            type="text"
                            value={formData.discountText}
                            onChange={e => setFormData({ ...formData, discountText: e.target.value })}
                            required
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium">Subtitle</label>
                    <textarea
                        value={formData.subtitle}
                        onChange={e => setFormData({ ...formData, subtitle: e.target.value })}
                        className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Target Date & Time</label>
                        <input
                            type="datetime-local"
                            value={formData.targetDate}
                            onChange={e => setFormData({ ...formData, targetDate: e.target.value })}
                            required
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Target Link</label>
                        <input
                            type="text"
                            value={formData.link}
                            onChange={e => setFormData({ ...formData, link: e.target.value })}
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium">Background Image URL</label>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={formData.imageUrl}
                            onChange={e => setFormData({ ...formData, imageUrl: e.target.value })}
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        />
                        {formData.imageUrl && (
                            <img src={formData.imageUrl} alt="Preview" className="h-10 w-10 object-cover rounded-md border" />
                        )}
                    </div>
                </div>

                <div className="flex justify-end pt-4">
                    <button
                        type="submit"
                        disabled={saving}
                        className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 disabled:opacity-50"
                    >
                        {saving ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Saving...
                            </>
                        ) : (
                            <>
                                <Save className="mr-2 h-4 w-4" />
                                Save Changes
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
}
