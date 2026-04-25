
import { Navbar } from "@/components/layout/Navbar";
import { Zap, Play, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function WorkflowsPage() {
  const mockWorkflows = [
    { id: 1, name: "Daily Sales Sync", status: "Success", lastRun: "2h ago" },
    { id: 2, name: "Customer LTV Calculator", status: "Running", lastRun: "Now" },
    { id: 3, name: "Marketing Export", status: "Failed", lastRun: "5h ago" },
  ];

  return (
    <main className="min-h-screen lineage-gradient pb-20">
      <Navbar />
      <div className="container mx-auto px-4 md:px-6 pt-10 md:pt-16">
        <header className="mb-12">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Lineage Workflows</h1>
          <p className="text-muted-foreground text-lg">Monitor and manage the automated discovery processes for your data lineage.</p>
        </header>

        <div className="space-y-4">
          {mockWorkflows.map((flow) => (
            <div key={flow.id} className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-card/40 border border-border/50 rounded-xl hover:bg-card/60 transition-all">
              <div className="flex items-center gap-4 mb-4 md:mb-0">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <Play className="text-accent w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{flow.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    Last run: {flow.lastRun}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Badge className={
                  flow.status === 'Success' ? 'bg-green-500/20 text-green-400 border-green-500/30' : 
                  flow.status === 'Running' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' : 
                  'bg-red-500/20 text-red-400 border-red-500/30'
                }>
                  {flow.status}
                </Badge>
                <button className="text-sm font-medium text-primary hover:underline">View Details</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
