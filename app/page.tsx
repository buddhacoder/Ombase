import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ModeToggle } from '@/components/mode-toggle';
import { Logo } from '@/components/logo';
import { ArrowRight, BarChart3, ShieldCheck, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground selection:bg-gold/30">
      <header className="px-6 lg:px-12 h-24 flex items-center justify-between border-b border-border/10 backdrop-blur-md sticky top-0 z-50">
        <Logo />
        <nav className="hidden md:flex items-center gap-10 text-sm font-medium text-ash/70 tracking-wide uppercase">
          <Link href="#features" className="hover:text-gold transition-colors">Features</Link>
          <Link href="#platform" className="hover:text-gold transition-colors">Platform</Link>
          <Link href="#pricing" className="hover:text-gold transition-colors">Pricing</Link>
        </nav>
        <div className="flex items-center gap-6">
          <ModeToggle />
          <Link href="/login">
            <Button variant="ghost" className="text-gold font-semibold">
              Log in
            </Button>
          </Link>
          <Link href="/signup">
            <Button variant="brand" size="sm" className="px-6">
              Get Started
            </Button>
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-40 overflow-hidden">
          {/* Background Elements */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
             <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-gold/10 blur-[150px] rounded-full opacity-50" />
             <div className="absolute bottom-[0%] right-[-10%] w-[40%] h-[40%] bg-gold/5 blur-[120px] rounded-full opacity-30" />
          </div>

          <div className="max-w-6xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-graphite border border-stone/20 text-xs font-semibold text-ash/80 mb-10 tracking-widest uppercase animate-fade-in">
              <span className="flex h-1.5 w-1.5 rounded-full bg-gold" />
              Private Beta Access
            </div>
            <h1 className="text-5xl lg:text-8xl font-bold tracking-tight mb-8 font-serif text-ash leading-[1.1]">
              Institutional Intelligence.<br />
              <span className="text-gold">Independent Power.</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg lg:text-xl text-ash/80 mb-14 leading-relaxed font-sans">
              Ombase provides middle-market real estate investors with the same analytical depth as institutional funds.
              Manage your portfolio with architectural restraint and data-driven precision.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <Link href="/signup">
                <Button variant="brand" size="xl" className="min-w-[240px]">
                  Access the Terminal <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/market">
                <Button variant="secondary" size="xl" className="min-w-[240px]">
                  View Market Data
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Market Stats Section */}
        <section className="py-16 border-y border-stone/10 bg-graphite/40">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
              <div className="space-y-2 border-l border-stone/20 pl-6">
                <p className="text-[10px] font-bold text-stone uppercase tracking-[0.2em]">10Y Treasury</p>
                <p className="text-2xl font-mono font-bold text-emerald-500">4.215% <span className="text-xs font-normal opacity-70">+0.012</span></p>
              </div>
              <div className="space-y-2 border-l border-stone/20 pl-6">
                <p className="text-[10px] font-bold text-stone uppercase tracking-[0.2em]">Avg Cap Rate (MF)</p>
                <p className="text-2xl font-mono font-bold text-ash">5.82%</p>
              </div>
              <div className="space-y-2 border-l border-stone/20 pl-6">
                <p className="text-[10px] font-bold text-stone uppercase tracking-[0.2em]">National Rent Index</p>
                <p className="text-2xl font-mono font-bold text-ash">1,984 <span className="text-xs font-normal text-rose-500">-0.2%</span></p>
              </div>
              <div className="space-y-2 border-l border-stone/20 pl-6">
                <p className="text-[10px] font-bold text-stone uppercase tracking-[0.2em]">Section 8 FMR (NYC)</p>
                <p className="text-2xl font-mono font-bold text-ash">$2,640</p>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Grid */}
        <section id="features" className="py-32 lg:py-48 max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-16">
            <div className="p-10 rounded-lg bg-graphite/30 border border-stone/10 hover:border-gold/30 transition-all duration-500 group shadow-card hover:shadow-hover">
              <div className="w-14 h-14 bg-gold/5 rounded-lg flex items-center justify-center text-gold mb-8 group-hover:scale-110 transition-transform duration-500 border border-gold/10">
                <BarChart3 className="w-7 h-7" />
              </div>
              <h3 className="text-3xl font-bold mb-6 font-serif text-ash">Institutional Analytics</h3>
              <p className="text-ash/70 leading-relaxed text-lg">
                Precision NOI, Cap Rate Spread, and DSCR calculations at your fingertips. No more messy spreadsheets.
              </p>
            </div>
            <div className="p-10 rounded-lg bg-graphite/30 border border-stone/10 hover:border-gold/30 transition-all duration-500 group shadow-card hover:shadow-hover">
              <div className="w-14 h-14 bg-gold/5 rounded-lg flex items-center justify-center text-gold mb-8 group-hover:scale-110 transition-transform duration-500 border border-gold/10">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-3xl font-bold mb-6 font-serif text-ash">Section 8 Compliance</h3>
              <p className="text-ash/70 leading-relaxed text-lg">
                Automated HUD FMR tracking and inspection schedules. Simplify the complexity of affordable housing.
              </p>
            </div>
            <div className="p-10 rounded-lg bg-graphite/30 border border-stone/10 hover:border-gold/30 transition-all duration-500 group shadow-card hover:shadow-hover">
              <div className="w-14 h-14 bg-gold/5 rounded-lg flex items-center justify-center text-gold mb-8 group-hover:scale-110 transition-transform duration-500 border border-gold/10">
                <Zap className="w-7 h-7" />
              </div>
              <h3 className="text-3xl font-bold mb-6 font-serif text-ash">Real-Time Insights</h3>
              <p className="text-ash/70 leading-relaxed text-lg">
                Live market feeds and portfolio performance alerts. Move as fast as the institutional funds do.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-40 lg:py-56 relative overflow-hidden bg-charcoal border-t border-stone/10">
           <div className="absolute inset-0 bg-gold/[0.02] -z-10" />
           <div className="max-w-4xl mx-auto px-6 text-center">
              <h2 className="text-4xl lg:text-7xl font-bold mb-10 font-serif text-ash leading-tight">Ready to elevate your strategy?</h2>
              <p className="text-ash/60 mb-16 max-w-xl mx-auto text-xl font-sans">
                Join our exclusive network for early access to the Ombase Terminal.
              </p>
              <Link href="/signup">
                <Button variant="brand" size="xl" className="h-20 px-20 text-2xl font-bold shadow-2xl shadow-gold/5 transition-all duration-500 hover:scale-105">
                  Claim Your Invite
                </Button>
              </Link>
           </div>
        </section>
      </main>

      <footer className="py-20 border-t border-stone/10 px-6 lg:px-12 bg-[#1E1E1D]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
          <Logo iconClassName="w-10 h-10 rounded-lg" className="gap-3" />
          <div className="flex gap-12 text-sm font-medium tracking-widest uppercase text-stone">
            <Link href="#" className="hover:text-gold transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-gold transition-colors">Terms</Link>
            <Link href="#" className="hover:text-gold transition-colors">Contact</Link>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-stone/5 text-center">
          <p className="text-[10px] text-stone uppercase tracking-[0.4em]">© 2025 Ombase. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
