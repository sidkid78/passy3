import Link from "next/link";
import {
    LayoutDashboard,
    Users,
    ListTodo,
    Wallet,
    Wand2
} from "lucide-react";
import { ReactNode } from "react";

const navItems = [
    { name: "Overview", href: "/planner", icon: LayoutDashboard },
    { name: "Guests", href: "/planner/guests", icon: Users },
    { name: "Tasks", href: "/planner/tasks", icon: ListTodo },
    { name: "Budget", href: "/planner/budget", icon: Wallet },
    { name: "Theme AI", href: "/planner/theme", icon: Wand2 },
];

export default function PlannerLayout({ children }: { children: ReactNode }) {
    return (
        <div className="flex min-h-screen bg-background relative overflow-hidden text-white">
            {/* Background Orbs */}
            <div className="orb orb-lavender pointer-events-none" />
            <div className="orb orb-rose pointer-events-none" />

            {/* Sidebar Navigation */}
            <aside className="w-64 border-r border-white/10 bg-black/20 backdrop-blur-xl hidden md:flex flex-col z-20">
                <div className="h-16 flex items-center px-6 border-b border-white/10">
                    <Wand2 className="w-5 h-5 text-primary mr-2" />
                    <span className="text-lg font-bold tracking-wider text-white">Passy AI</span>
                </div>

                <nav className="flex-1 px-4 py-8 space-y-2">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="flex items-center gap-3 px-4 py-3 rounded-lg text-white/70 hover:text-white hover:bg-white/5 transition-colors font-medium"
                        >
                            <item.icon className="w-5 h-5" />
                            {item.name}
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t border-white/10">
                    <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-white/5">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                            P
                        </div>
                        <div>
                            <p className="text-sm font-medium">Demo User</p>
                            <p className="text-xs text-white/50">Owner</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 relative z-10 flex flex-col h-screen overflow-y-auto w-full">
                {/* Mobile Header */}
                <header className="md:hidden h-16 border-b border-white/10 bg-black/20 backdrop-blur-xl flex items-center px-4 sticky top-0 z-20">
                    <Wand2 className="w-5 h-5 text-primary mr-2" />
                    <span className="text-lg font-bold tracking-wider text-white">Passy</span>
                </header>

                <div className="flex-1 p-4 sm:p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
