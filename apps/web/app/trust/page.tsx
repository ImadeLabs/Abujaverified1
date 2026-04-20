export default function TrustPage() {
    return (
        <div className="container mx-auto px-4 py-16 text-center max-w-3xl">
            <h1 className="text-4xl font-bold mb-6">Our Verification Promise</h1>
            <p className="text-xl text-muted-foreground mb-12">
                We understand the pain of "audio" listings and fake agents.
                AbujaVerified exists to solve the trust deficit in the Abuja real estate market.
            </p>

            <div className="grid gap-8 md:grid-cols-2 text-left">
                <div className="p-6 bg-white rounded-lg shadow-sm border">
                    <h3 className="font-bold text-lg mb-2">1. Physical Verification</h3>
                    <p className="text-slate-600">Every listing on our platform has been physically visited by our internal team. We verify the property exists and matches the description.</p>
                </div>
                <div className="p-6 bg-white rounded-lg shadow-sm border">
                    <h3 className="font-bold text-lg mb-2">2. Zero Fake Agents</h3>
                    <p className="text-slate-600">You never deal with random agents. You deal with our concierge. We vet the landlords and listing agents so you don't have to.</p>
                </div>
                <div className="p-6 bg-white rounded-lg shadow-sm border">
                    <h3 className="font-bold text-lg mb-2">3. Accurate Media</h3>
                    <p className="text-slate-600">What you see is what you get. Our media is timestamped and location-verified using our proprietary technology.</p>
                </div>
                <div className="p-6 bg-white rounded-lg shadow-sm border">
                    <h3 className="font-bold text-lg mb-2">4. Secure Process</h3>
                    <p className="text-slate-600">We guide you through the negotiation and payment process to ensure you are not defrauded.</p>
                </div>
            </div>
        </div>
    );
}
