
import { SearchInterface } from "@/components/lineage/SearchInterface";
import { Navbar } from "@/components/layout/Navbar";
import { Zap, Shield, Search } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen lineage-gradient relative overflow-hidden pb-10 md:pb-20">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-primary/5 rounded-full blur-[80px] md:blur-[100px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[200px] md:w-[300px] h-[200px] md:h-[300px] bg-accent/5 rounded-full blur-[60px] md:blur-[80px] translate-y-1/2 -translate-x-1/2" />

      <Navbar />

      {/* Hero Content */}
      <section className="container mx-auto px-4 md:px-6 pt-10 md:pt-16 pb-12 text-center relative z-10">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-[1.1]">
          Unlock the Secret Life <br className="hidden sm:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
            of Your Data
          </span>
        </h1>
        <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 md:mb-12 px-4">
          Conversational data lineage powered by AI and OpenMetadata. 
          Trace dependencies, discover owners, and prevent breaking changes in seconds.
        </p>
      </section>

      {/* Main App Interface */}
      <section className="relative z-10 mb-16 md:mb-24 px-4">
        <SearchInterface />
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        <div className="p-6 md:p-8 rounded-2xl bg-secondary/10 border border-border/50 hover:bg-secondary/20 transition-all group">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Zap className="text-primary w-5 h-5 md:w-6 md:h-6" />
          </div>
          <h3 className="text-lg md:text-xl font-semibold mb-3">Instant Insights</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            No more complex SQL queries. Just ask "What uses table X?" and get real-time column-level lineage from your metadata instance.
          </p>
        </div>
        <div className="p-6 md:p-8 rounded-2xl bg-secondary/10 border border-border/50 hover:bg-secondary/20 transition-all group">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Search className="text-accent w-5 h-5 md:w-6 md:h-6" />
          </div>
          <h3 className="text-lg md:text-xl font-semibold mb-3">AI Discovery</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Our natural language engine understands your semantic intent, identifying target tables and columns even when you're not precise.
          </p>
        </div>
        <div className="p-6 md:p-8 rounded-2xl bg-secondary/10 border border-border/50 hover:bg-secondary/20 transition-all group">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Shield className="text-primary w-5 h-5 md:w-6 md:h-6" />
          </div>
          <h3 className="text-lg md:text-xl font-semibold mb-3">Impact Guard</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Quickly identify downstream dashboards and data owners before making schema changes. Sleep better knowing your pipelines are safe.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 md:px-6 mt-20 md:mt-32 pt-8 md:pt-12 border-t border-border/30 text-center">
        <p className="text-xs md:text-sm text-muted-foreground/50">
          Lineage Whisperer &copy; 2026. Built for the OpenMetadata Hackathon.
        </p>
      </footer>
    </main>
  );
}
