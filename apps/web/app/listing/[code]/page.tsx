"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge"; // Wrong import, fixing below

export default function ListingDetail({ params }: { params: { code: string } }) {
    // Mock fetch based on code
    const listing = {
        code: params.code,
        title: "Luxury 4 Bedroom Terrace Duplex",
        price: "N250,000,000",
        location: "Guzape, Abuja",
        description: "Exquisitely finished 4 bedroom terrace duplex with BQ...",
        features: ["All Rooms Ensuite", "Fitted Kitchen", "24h Security", "Ample Parking"],
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="grid md:grid-cols-2 gap-8">
                {/* Media Section */}
                <div className="space-y-4">
                    <div className="aspect-square bg-slate-200 rounded-xl overflow-hidden shadow-sm relative">
                        <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                            [Video Player Placeholder]
                        </div>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="aspect-square bg-slate-100 rounded-lg" />
                        ))}
                    </div>
                </div>

                {/* Details Section */}
                <div className="space-y-8">
                    <div>
                        <h1 className="text-3xl font-bold">{listing.title}</h1>
                        <p className="text-xl text-green-600 font-bold mt-2">{listing.price}</p>
                        <p className="text-muted-foreground mt-1 flex items-center">
                            {listing.location}
                        </p>
                    </div>

                    <div className="prose max-w-none text-slate-600">
                        <p>{listing.description}</p>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-3">Key Features</h3>
                        <ul className="grid grid-cols-2 gap-2">
                            {listing.features.map((f) => (
                                <li key={f} className="flex items-center text-sm">
                                    <span className="h-1.5 w-1.5 rounded-full bg-green-500 mr-2" />
                                    {f}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <Card className="bg-slate-50 border-slate-200">
                        <CardHeader>
                            <CardTitle className="text-lg">Interested? Contact Concierge</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-sm text-muted-foreground">
                                Our internal concierge team will handle your request.
                                We do not share your details with external agents.
                            </p>
                            <div className="grid gap-2">
                                <Input placeholder="Your Name" />
                                <Input placeholder="Phone Number" />
                                <Input placeholder="Email (Optional)" />
                            </div>
                            <Button className="w-full bg-green-600 hover:bg-green-700">
                                Request Availability
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
