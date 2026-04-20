import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { LayoutDashboard, Inbox, User, LogOut, Home } from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex h-screen w-full bg-slate-50">
            <aside className="w-64 border-r bg-white p-6 hidden md:flex flex-col">
                <div className="mb-8 flex items-center space-x-2">
                    <Home className="h-6 w-6 text-green-600" />
                    <span className="text-xl font-bold">AbujaVerified</span>
                </div>
                <nav className="flex-1 space-y-2">
                    <Link href="/admin">
                        <Button variant="ghost" className="w-full justify-start">
                            <LayoutDashboard className="mr-2 h-4 w-4" />
                            Overview
                        </Button>
                    </Link>
                    <Link href="/admin/inbox">
                        <Button variant="ghost" className="w-full justify-start">
                            <Inbox className="mr-2 h-4 w-4" />
                            Inbox (WhatsApp)
                        </Button>
                    </Link>
                    <Link href="/admin/leads">
                        <Button variant="ghost" className="w-full justify-start">
                            <User className="mr-2 h-4 w-4" />
                            Leads & Agents
                        </Button>
                    </Link>
                </nav>
                <div className="mt-auto">
                    <Button variant="outline" className="w-full">
                        <LogOut className="mr-2 h-4 w-4" /> Logout
                    </Button>
                </div>
            </aside>
            <main className="flex-1 overflow-auto p-8">
                {children}
            </main>
        </div>
    );
}
