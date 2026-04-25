"use client";

import React, { useState } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Database, Network, ArrowRight, User, LayoutDashboard, AlertCircle, Loader2 } from 'lucide-react';
import { naturalLanguageLineageQuery } from '@/ai/flows/natural-language-lineage-query';
import { getLineage, LineageResult, keywordFallback } from '@/lib/mock-lineage';
import { cn } from '@/lib/utils';

export function SearchInterface() {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<LineageResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      let tableName = '';
      let columnName = '';

      try {
        const aiResponse = await naturalLanguageLineageQuery({ question: query });
        tableName = aiResponse.tableName;
        columnName = aiResponse.columnName;
      } catch (aiErr) {
        console.warn("AI extraction failed, falling back to keyword matching:", aiErr);
      }
      
      if (!tableName) {
        const fallback = keywordFallback(query);
        tableName = fallback.tableName;
        columnName = fallback.columnName;
      }

      if (!tableName) {
        setError("Couldn't identify a table in your question. Try 'what uses customers.ltv?'");
        setIsLoading(false);
        return;
      }

      const lineageData = await getLineage(tableName, columnName);
      
      if (!lineageData) {
        setError(`Table '${tableName}' not found in our metadata catalog. Try 'orders' or 'customers'.`);
      } else {
        setResult(lineageData);
      }
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "An unexpected error occurred while analyzing the data lineage.");
    } finally {
      setIsLoading(false);
    }
  };

  const setExample = (text: string) => {
    setQuery(text);
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6 md:space-y-8">
      {/* Search Section */}
      <div className="relative group mb-14 md:mb-10">
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-2 p-2 bg-card rounded-xl border-2 lineage-pulse shadow-2xl">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask anything... e.g., 'what uses customers.ltv?'" 
              className="bg-transparent border-none pl-12 h-12 md:h-14 text-base md:text-lg focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-muted-foreground/50"
              disabled={isLoading}
            />
          </div>
          <Button 
            type="submit" 
            className="h-12 md:h-14 px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-lg transition-all"
            disabled={isLoading || !query.trim()}
          >
            {isLoading ? <Loader2 className="animate-spin mr-2" /> : null}
            {isLoading ? "Analyzing..." : "Trace Lineage"}
          </Button>
        </form>
        <div className="absolute -bottom-12 md:-bottom-8 left-2 md:left-4 flex flex-wrap gap-x-3 md:gap-x-4 gap-y-1 text-[10px] md:text-xs text-muted-foreground">
          <span className="font-bold text-accent/80 uppercase tracking-wider">Try:</span>
          <button type="button" onClick={() => setExample("downstream of orders")} className="hover:text-primary transition-colors underline decoration-primary/20 underline-offset-2">"downstream of orders"</button>
          <button type="button" onClick={() => setExample("what depends on customers.ltv?")} className="hover:text-primary transition-colors underline decoration-primary/20 underline-offset-2">"what depends on customers.ltv?"</button>
          <button type="button" onClick={() => setExample("raw_sales_data")} className="hover:text-primary transition-colors underline decoration-primary/20 underline-offset-2">"raw_sales_data"</button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <Card className="border-destructive/50 bg-destructive/10 animate-in fade-in zoom-in-95 duration-200">
          <CardContent className="pt-6 flex items-start md:items-center gap-3 text-destructive">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 md:mt-0" />
            <p className="font-medium text-sm md:text-base">{error}</p>
          </CardContent>
        </Card>
      )}

      {/* Results Section */}
      {result && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* Main Entity Summary */}
          <Card className="col-span-1 md:col-span-3 border-accent/20 lineage-gradient overflow-hidden">
            <CardHeader className="p-4 md:p-6 pb-6">
              <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                <div className="w-full">
                  <Badge className="bg-accent text-accent-foreground mb-3">Target Table</Badge>
                  <CardTitle className="text-2xl sm:text-3xl md:text-4xl flex items-center gap-2 flex-wrap break-all">
                    <Database className="w-6 h-6 md:w-8 md:h-8 text-primary shrink-0" />
                    {result.tableName}
                    {result.columnName && (
                      <>
                        <span className="text-muted-foreground">.</span>
                        <span className="text-accent">{result.columnName}</span>
                      </>
                    )}
                  </CardTitle>
                </div>
                <div className="sm:text-right shrink-0">
                  <span className="text-[10px] md:text-xs text-muted-foreground block mb-1 font-bold uppercase tracking-widest">Data Owner</span>
                  <div className="flex items-center gap-2 bg-secondary/50 px-3 py-1.5 rounded-full border border-border whitespace-nowrap">
                    <User className="w-4 h-4 text-accent" />
                    <span className="text-xs md:text-sm font-medium">{result.owner}</span>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Upstream Dependencies */}
          <Card className="bg-secondary/10 border-border/50">
            <CardHeader className="p-4 md:p-6">
              <CardTitle className="text-base md:text-lg flex items-center gap-2">
                <Network className="w-4 h-4 md:w-5 md:h-5 text-muted-foreground rotate-180" />
                Upstream
              </CardTitle>
              <CardDescription className="text-xs md:text-sm">Sources feeding this table</CardDescription>
            </CardHeader>
            <CardContent className="p-4 md:p-6 pt-0 space-y-3">
              {result.upstream.length > 0 ? (
                result.upstream.map((entity) => (
                  <div key={entity.id} className="group p-3 bg-card border border-border/50 rounded-lg hover:border-accent/40 transition-colors">
                    <div className="flex items-center gap-2">
                      <Database className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span className="font-mono text-xs md:text-sm truncate">{entity.name}</span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs md:text-sm text-muted-foreground italic">No upstream sources found.</p>
              )}
            </CardContent>
          </Card>

          {/* Downstream Dependencies */}
          <Card className="bg-secondary/10 border-border/50">
            <CardHeader className="p-4 md:p-6">
              <CardTitle className="text-base md:text-lg flex items-center gap-2">
                <Network className="w-4 h-4 md:w-5 md:h-5 text-accent" />
                Downstream
              </CardTitle>
              <CardDescription className="text-xs md:text-sm">Tables using this data</CardDescription>
            </CardHeader>
            <CardContent className="p-4 md:p-6 pt-0 space-y-3">
              {result.downstream.length > 0 ? (
                result.downstream.map((entity) => (
                  <div key={entity.id} className="group p-3 bg-card border border-border/50 rounded-lg hover:border-accent/40 transition-colors">
                    <div className="flex items-center gap-2">
                      <Database className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span className="font-mono text-xs md:text-sm truncate">{entity.name}</span>
                      <ArrowRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity hidden md:block" />
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs md:text-sm text-muted-foreground italic">No downstream dependencies.</p>
              )}
            </CardContent>
          </Card>

          {/* Linked Dashboards */}
          <Card className="bg-secondary/10 border-border/50">
            <CardHeader className="p-4 md:p-6">
              <CardTitle className="text-base md:text-lg flex items-center gap-2">
                <LayoutDashboard className="w-4 h-4 md:w-5 md:h-5 text-accent" />
                Dashboards
              </CardTitle>
              <CardDescription className="text-xs md:text-sm">Impacted reporting tools</CardDescription>
            </CardHeader>
            <CardContent className="p-4 md:p-6 pt-0 space-y-3">
              {result.dashboards.length > 0 ? (
                result.dashboards.map((entity) => (
                  <div key={entity.id} className="group p-3 bg-card border border-border/50 rounded-lg hover:border-accent/40 transition-colors">
                    <div className="flex items-center gap-2">
                      <LayoutDashboard className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span className="text-xs md:text-sm font-medium truncate">{entity.name}</span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs md:text-sm text-muted-foreground italic">No linked dashboards found.</p>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Empty State */}
      {!result && !isLoading && !error && (
        <div className="text-center py-12 md:py-20 animate-in fade-in duration-1000">
          <div className="inline-block p-5 md:p-6 rounded-full bg-secondary/30 mb-6">
            <Network className="w-12 h-12 md:w-16 md:h-16 text-muted-foreground/30" />
          </div>
          <h2 className="text-xl md:text-2xl font-semibold mb-2 text-muted-foreground">Ask Lineage Whisperer</h2>
          <p className="text-sm md:text-base text-muted-foreground max-w-sm md:max-w-md mx-auto px-4">
            Get instant visibility into your data flow. Ask questions in plain English to see upstream sources and downstream impact.
          </p>
        </div>
      )}
    </div>
  );
}