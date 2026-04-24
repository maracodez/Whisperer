import { SearchInterface } from "@/components/lineage/SearchInterface";
import { Database, Zap, Shield, Search } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen lineage-gradient relative overflow-hidden pb-20">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-accent/5 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2" />

      {/* Header */}
      <nav className="container mx-auto px-6 py-8 flex justify-between items-center relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Database className="text-background w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">
            Lineage <span className="text-accent">Whisperer</span>
          </span>
        </div>
        <div className="hidden md:flex gap-8 items-center">
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Catalog</a>
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Workflows</a>
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Settings</a>
          <button className="bg-secondary px-4 py-2 rounded-lg text-sm font-medium border border-border hover:bg-secondary/80 transition-colors">
            Connect OpenMetadata
          </button>
        </div>
      </nav>

      {/* Hero Content */}
      <section className="container mx-auto px-6 pt-16 pb-12 text-center relative z-10">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-tight">
          Unlock the Secret Life <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
            of Your Data
          </span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
          Conversational data lineage powered by AI and OpenMetadata. 
          Trace dependencies, discover owners, and prevent breaking changes in seconds.
        </p>
      </section>

      {/* Main App Interface */}
      <section className="relative z-10 mb-20">
        <SearchInterface />
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-8 rounded-2xl bg-secondary/10 border border-border/50 hover:bg-secondary/20 transition-all group">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Zap className="text-primary w-6 h-6" />
          </div>
          <h3 className="text-xl font-semibold mb-3">Instant Insights</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            No more complex SQL queries. Just ask "What uses table X?" and get real-time column-level lineage from your OpenMetadata instance.
          </p>
        </div>
        <div className="p-8 rounded-2xl bg-secondary/10 border border-border/50 hover:bg-secondary/20 transition-all group">
          <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Search className="text-accent w-6 h-6" />
          </div>
          <h3 className="text-xl font-semibold mb-3">AI Discovery</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Our natural language engine understands your semantic intent, identifying target tables and columns even when you're not precise.
          </p>
        </div>
        <div className="p-8 rounded-2xl bg-secondary/10 border border-border/50 hover:bg-secondary/20 transition-all group">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Shield className="text-primary w-6 h-6" />
          </div>
          <h3 className="text-xl font-semibold mb-3">Impact Guard</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Quickly identify downstream dashboards and data owners before making schema changes. Sleep better knowing your pipelines are safe.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-6 mt-32 pt-12 border-t border-border/30 text-center">
        <p className="text-sm text-muted-foreground/50">
          Lineage Whisperer &copy; 2024. Built for the OpenMetadata Hackathon.
        </p>
      </footer>
    </main>
  );
}
