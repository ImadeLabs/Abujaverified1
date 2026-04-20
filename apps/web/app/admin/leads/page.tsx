"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge"; // Mock
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"; // Need to create or mock

// Mock Data
const LEADS = [
    { id: 1, name: "Chioma Okeke", listing: "ABV-1001", status: "NEW", agent: null, date: "2023-10-27" },
    { id: 2, name: "David Ibrahim", listing: "ABV-1002", status: "ASSIGNED", agent: "ABV04", date: "2023-10-26" },
    { id: 3, name: "Sarah Doe", listing: "General Inquiry", status: "WON", agent: "ABV01", date: "2023-10-25" },
];

export default function LeadsPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Leads Management</h1>
            <Card>
                <CardHeader>
                    <CardTitle>Recent Leads</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-8">
                        {LEADS.map((lead) => (
                            <div key={lead.id} className="flex items-center">
                                <div className="h-9 w-9 rounded-full bg-slate-200 flex items-center justify-center mr-4">
                                    {lead.name[0]}
                                </div>
                                <div className="ml-4 space-y-1">
                                    <p className="text-sm font-medium leading-none">{lead.name}</p>
                                    <p className="text-sm text-muted-foreground">
                                        Inquired about <span className="font-mono text-xs bg-slate-100 px-1 rounded">{lead.listing}</span>
                                    </p>
                                </div>
                                <div className="ml-auto font-medium flex items-center gap-4">
                                    <div className={`text-xs px-2 py-1 rounded ${lead.status === 'NEW' ? 'bg-blue-100 text-blue-800' :
                                            lead.status === 'ASSIGNED' ? 'bg-yellow-100 text-yellow-800' :
                                                'bg-green-100 text-green-800'
                                        }`}>
                                        {lead.status}
                                    </div>
                                    <div className="text-sm text-muted-foreground w-32 text-right">
                                        {lead.agent ? `Agent: ${lead.agent}` : 'Unassigned'}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
