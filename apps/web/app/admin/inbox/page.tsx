"use client";

import { useState } from "react"; // Mock state
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, X, Play } from "lucide-react";

// Mock Data
const MOCK_INBOX_ITEMS = [
    {
        id: "1",
        type: "video",
        url: "https://example.com/video1.mp4",
        caption: "3 Bedroom Flat in Maitama. N150m. #luxury",
        agent: "ABV01",
        timestamp: "10 min ago",
    },
    {
        id: "2",
        type: "image",
        url: "https://example.com/image1.jpg",
        caption: "Land for sale, Wuse 2. 600sqm.",
        agent: "ABV03",
        timestamp: "2 hours ago",
    },
];

export default function InboxPage() {
    const [items, setItems] = useState(MOCK_INBOX_ITEMS);

    const handleApprove = (id: string) => {
        // In real app, PATCH /listings/{id}/status -> DRAFT/LIVE
        console.log("Approved", id);
        setItems(items.filter((i) => i.id !== id));
    };

    const handleReject = (id: string) => {
        console.log("Rejected", id);
        setItems(items.filter((i) => i.id !== id));
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">WhatsApp Inbox</h1>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                    <Card key={item.id} className="overflow-hidden">
                        <div className="aspect-video bg-slate-100 relative flex items-center justify-center">
                            {item.type === "video" ? (
                                <Play className="h-12 w-12 text-slate-400" />
                            ) : (
                                <div className="h-full w-full bg-slate-200" />
                            )}
                            <div className="absolute top-2 right-2 bg-black/50 text-white px-2 py-1 text-xs rounded">
                                From {item.agent}
                            </div>
                        </div>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-base line-clamp-2">{item.caption}</CardTitle>
                            <p className="text-xs text-muted-foreground">{item.timestamp}</p>
                        </CardHeader>
                        <CardContent className="flex gap-2">
                            <Button className="flex-1 bg-green-600 hover:bg-green-700" onClick={() => handleApprove(item.id)}>
                                <Check className="mr-2 h-4 w-4" /> Approve
                            </Button>
                            <Button className="flex-1" variant="outline" onClick={() => handleReject(item.id)}>
                                <X className="mr-2 h-4 w-4" /> Reject
                            </Button>
                        </CardContent>
                    </Card>
                ))}
                {items.length === 0 && (
                    <div className="col-span-full text-center py-12 text-muted-foreground">
                        No new media in inbox.
                    </div>
                )}
            </div>
        </div>
    );
}
