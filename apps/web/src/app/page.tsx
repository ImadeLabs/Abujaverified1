"use client";

import { useState } from "react";
import { ShieldCheck, CheckCircle2, ChevronRight, Home, Search, FileText } from "lucide-react";
import axios from "axios";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
      await axios.post(`${apiUrl}/leads`, {
        ...formData,
        message: `[Due Diligence Request] - ${formData.message}`
      });
      setStatus("success");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (err: any) {
      console.error(err);
      setStatus("error");
      setErrorMessage(err.response?.data?.message || "Failed to submit request.");
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-zinc-50 font-sans selection:bg-[#B8860B] selection:text-white">
      {/* Navbar Section */}
      <nav className="fixed top-0 w-full z-50 bg-[#0A0A0A]/80 backdrop-blur-md border-b border-white/10 transition-all duration-300">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#B8860B] to-[#DAA520] flex items-center justify-center p-[2px]">
              <div className="w-full h-full bg-[#0A0A0A] rounded-full flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-[#DAA520]" />
              </div>
            </div>
            <span className="text-xl font-bold tracking-tight text-white">Abuja<span className="text-[#DAA520]">Verified</span></span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-zinc-400">
            <a href="#" className="hover:text-white transition-colors hover:text-[#DAA520]">Home</a>
            <a href="#services" className="hover:text-white transition-colors hover:text-[#DAA520]">Services</a>
            <a href="#due-diligence" className="hover:text-white transition-colors hover:text-[#DAA520]">Due Diligence</a>
          </div>
          <a href="#due-diligence" className="px-5 py-2.5 rounded-full bg-[#DAA520] hover:bg-[#B8860B] text-black font-semibold text-sm transition-all shadow-[0_0_20px_rgba(218,165,32,0.3)] hover:shadow-[0_0_25px_rgba(218,165,32,0.5)]">
            Start Request
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 md:pt-52 md:pb-32 px-6 overflow-hidden flex flex-col items-center text-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#DAA520] rounded-full blur-[150px] opacity-[0.07] pointer-events-none" />
        
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-[#DAA520] mb-8 backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DAA520] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#DAA520]"></span>
          </span>
          Official Due Diligence Service
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight max-w-4xl leading-[1.1] mb-6">
          Invest with absolute <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#DAA520] via-[#F4D03F] to-[#DAA520]">Certainty in Abuja</span>
        </h1>
        
        <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mb-12 font-light">
          We perform rigorous due diligence on properties, lands, and investments to ensure your portfolio is completely shielded against risk and fraud.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a href="#due-diligence" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-black font-semibold text-base transition-all hover:bg-zinc-200">
            Request Service <ChevronRight className="w-4 h-4" />
          </a>
          <a href="#how-it-works" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-semibold text-base transition-all hover:bg-white/10">
            How it works
          </a>
        </div>
      </section>

      {/* Features/Stats Section */}
      <section className="border-y border-white/10 bg-white/[0.02]" id="how-it-works">
        <div className="container mx-auto px-6 py-16">
          <div className="grid md:grid-cols-3 gap-12 divide-y md:divide-y-0 md:divide-x divide-white/10 text-center">
            <div className="flex flex-col items-center pt-8 md:pt-0">
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 border border-white/10 group-hover:scale-110 transition-transform">
                <Search className="w-6 h-6 text-[#DAA520]" />
              </div>
              <h3 className="text-xl font-bold mb-3">Comprehensive Search</h3>
              <p className="text-zinc-400 text-sm">We verify land registry records, FCDA documents, and ownership claims to ensure complete transparency.</p>
            </div>
            <div className="flex flex-col items-center pt-8 md:pt-0 pb-8 md:pb-0">
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 border border-white/10">
                <FileText className="w-6 h-6 text-[#DAA520]" />
              </div>
              <h3 className="text-xl font-bold mb-3">Authentic Documentation</h3>
              <p className="text-zinc-400 text-sm">Confirm that CofOs, RofOs, and deed of assignments are fully legitimate and properly registered.</p>
            </div>
            <div className="flex flex-col items-center md:pt-0 pt-8">
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 border border-white/10">
                <Home className="w-6 h-6 text-[#DAA520]" />
              </div>
              <h3 className="text-xl font-bold mb-3">Physical Verification</h3>
              <p className="text-zinc-400 text-sm">On-site inspections and verifications to confirm the property matches the exact details provided.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Request Form Section */}
      <section id="due-diligence" className="py-24 relative px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#DAA520]/10 text-sm font-medium text-[#DAA520]">
                <ShieldCheck className="w-4 h-4" /> Secure Form
              </div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
                Request Due <span className="text-[#DAA520]">Diligence</span>
              </h2>
              <p className="text-zinc-400 text-lg">
                Submit the details of the property, land, or project. Our verified agents and analysts will immediately begin the vetting process.
              </p>

              <div className="space-y-4 pt-4">
                {[
                  "CAC Incorporated Company (RC)",
                  "Verified FCDA Connections",
                  "Secure & Confidential Process"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    <span className="text-zinc-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Form Widget */}
            <div className="bg-[#111111] border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-[#DAA520] rounded-full blur-[100px] opacity-[0.05] pointer-events-none" />
              
              {status === "success" ? (
                <div className="flex flex-col items-center justify-center text-center space-y-4 py-12">
                  <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-2">
                    <CheckCircle2 className="w-10 h-10 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Request Received</h3>
                  <p className="text-zinc-400">Our agents will contact you shortly to begin the verification.</p>
                  <button onClick={() => setStatus("idle")} className="mt-6 text-[#DAA520] hover:text-white font-medium transition-colors">
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-zinc-300">Full Name</label>
                    <input 
                      required
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-[#DAA520]/50 focus:border-transparent transition-all"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-zinc-300">Email Address</label>
                      <input 
                        required
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-[#DAA520]/50 transition-all"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-zinc-300">Phone Number</label>
                      <input 
                        required
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+234 ..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-[#DAA520]/50 transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-zinc-300">Property / Inquiry Details</label>
                    <textarea 
                      required
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Please provide addresses, sizes, or context for the requested verification..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-[#DAA520]/50 transition-all resize-none"
                    />
                  </div>

                  {status === "error" && (
                    <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm">
                      {errorMessage}
                    </div>
                  )}

                  <button 
                    disabled={status === "loading"}
                    className="w-full py-4 rounded-xl bg-[#DAA520] hover:bg-[#B8860B] text-black font-bold text-base transition-all disabled:opacity-70 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(218,165,32,0.15)] flex items-center justify-center gap-2"
                  >
                    {status === "loading" ? "Submitting..." : "Submit Secure Request"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black py-12 text-center text-zinc-500 text-sm mt-12">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-center gap-2 mb-4">
            <ShieldCheck className="w-5 h-5 text-[#DAA520]" />
            <span className="text-lg font-bold tracking-tight text-white">Abuja<span className="text-[#DAA520]">Verified</span></span>
          </div>
          <p>© {new Date().getFullYear()} AbujaVerified Due Diligence Service. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
