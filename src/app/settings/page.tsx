
'use client';

import { Navbar } from "@/components/layout/Navbar";
import { useDoc } from "@/firebase";
import { Settings, Shield, Globe, Terminal } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function SettingsPage() {
  const { data: config, loading } = useDoc<{ url: string; token: string }>('settings/openmetadata');

  return (
    <main className="min-h-screen lineage-gradient pb-20">
      <Navbar />
      <div className="container mx-auto px-4 md:px-6 pt-10 md:pt-16">
        <header className="mb-12">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Application Settings</h1>
          <p className="text-muted-foreground text-lg">Manage your connections, API keys, and global configurations.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="bg-card/40 border-border/50">
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <Shield className="text-primary w-5 h-5" />
                <CardTitle>OpenMetadata Connection</CardTitle>
              </div>
              <CardDescription>Status and configuration of your metadata integration.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-border/30">
                <span className="text-sm text-muted-foreground">Connection Status</span>
                <Badge variant={config ? "default" : "destructive"}>
                  {config ? "Connected" : "Disconnected"}
                </Badge>
              </div>
              <div className="space-y-1">
                <span className="text-sm text-muted-foreground">Endpoint URL</span>
                <p className="font-mono text-xs break-all bg-secondary/30 p-2 rounded">
                  {loading ? "Loading..." : config?.url || "No URL configured"}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/40 border-border/50">
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <Globe className="text-accent w-5 h-5" />
                <CardTitle>Global Preferences</CardTitle>
              </div>
              <CardDescription>Interface and localization settings.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 opacity-50">
              <div className="flex justify-between items-center py-2 border-b border-border/30">
                <span className="text-sm text-muted-foreground">Language</span>
                <span className="text-sm font-medium">English (US)</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-border/30">
                <span className="text-sm text-muted-foreground">Timezone</span>
                <span className="text-sm font-medium">UTC</span>
              </div>
              <p className="text-[10px] text-center italic mt-4">Advanced UI controls coming soon in v2.0</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
