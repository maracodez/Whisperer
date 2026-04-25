
import { Navbar } from "@/components/layout/Navbar";
import { Database, FolderOpen, Tag } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function CatalogPage() {
  const mockCategories = [
    { name: "Sales Data", count: 12, icon: Database },
    { name: "Customer Analytics", count: 8, icon: Tag },
    { name: "Raw Ingestion", count: 24, icon: FolderOpen },
  ];

  return (
    <main className="min-h-screen lineage-gradient pb-20">
      <Navbar />
      <div className="container mx-auto px-4 md:px-6 pt-10 md:pt-16">
        <header className="mb-12">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Data Catalog</h1>
          <p className="text-muted-foreground text-lg">Browse and discover all registered data assets in your OpenMetadata instance.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mockCategories.map((cat) => (
            <Card key={cat.name} className="bg-card/50 border-border/50 hover:border-primary/50 transition-colors cursor-pointer group">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <cat.icon className="text-primary w-6 h-6" />
                </div>
                <div>
                  <CardTitle className="text-xl">{cat.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{cat.count} assets found</p>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>

        <div className="mt-12 p-12 rounded-2xl border border-dashed border-border/50 text-center">
          <p className="text-muted-foreground italic">Connect your OpenMetadata instance to sync real assets.</p>
        </div>
      </div>
    </main>
  );
}
