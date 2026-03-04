"use client";

import { useState } from "react";
import { createClient } from "../../lib/supabase/client";
import { GlassCard } from "../../components/GlassCard";
import { PassyButton } from "../../components/PassyButton";
import { Wand2, Mail } from "lucide-react";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const supabase = createClient();

    const handleMagicLink = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        const { error } = await supabase.auth.signInWithOtp({
            email,
            options: {
                emailRedirectTo: `${location.origin}/auth/callback?next=/planner`,
            },
        });

        if (error) {
            setMessage(error.message);
        } else {
            setMessage("Check your email for the magic link!");
        }
        setLoading(false);
    };

    const handleGoogleLogin = async () => {
        supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: `${location.origin}/auth/callback?next=/planner`,
            }
        });
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden p-4">
            {/* Background Orbs */}
            <div className="orb orb-lavender" />
            <div className="orb orb-rose" />

            <GlassCard className="w-full max-w-md p-8 z-10 flex flex-col pt-12 items-center text-center">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex flex-col items-center justify-center mb-6">
                    <Wand2 className="w-8 h-8 text-primary" />
                </div>

                <h1 className="text-3xl font-bold text-white mb-2">Welcome to Passy</h1>
                <p className="text-white/60 mb-8">Sign in or create an account to start planning your perfect baby shower.</p>

                <form onSubmit={handleMagicLink} className="w-full space-y-4 mb-6">
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        required
                    />
                    <PassyButton type="submit" className="w-full" disabled={loading}>
                        <Mail className="w-4 h-4 mr-2" />
                        {loading ? "Sending link..." : "Send Magic Link"}
                    </PassyButton>
                </form>

                {message && (
                    <p className="text-sm text-passy-accent-rose mb-6">{message}</p>
                )}

                <div className="w-full flex items-center gap-4 mb-6">
                    <div className="flex-1 h-px bg-white/10"></div>
                    <span className="text-sm text-white/40 uppercase tracking-wider">OR</span>
                    <div className="flex-1 h-px bg-white/10"></div>
                </div>

                <PassyButton variant="secondary" onClick={handleGoogleLogin} className="w-full">
                    {/* Simple Google G SVG */}
                    <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                    </svg>
                    Continue with Google
                </PassyButton>
            </GlassCard>
        </div>
    );
}
