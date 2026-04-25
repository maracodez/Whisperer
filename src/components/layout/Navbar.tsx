
'use client';

import React from 'react';
import Link from 'next/link';
import { Database, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { ConnectionDialog } from "@/components/lineage/ConnectionDialog";

export function Navbar() {
  return (
    <nav className="container mx-auto px-4 md:px-6 py-6 md:py-8 flex justify-between items-center relative z-10">
      <Link href="/" className="flex items-center gap-2 group">
        <div className="w-8 h-8 md:w-10 md:h-10 bg-primary rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform">
          <Database className="text-background w-5 h-5 md:w-6 md:h-6" />
        </div>
        <span className="text-lg md:text-xl font-bold tracking-tight text-foreground">
          Lineage <span className="text-accent">Whisperer</span>
        </span>
      </Link>
      
      {/* Desktop Nav */}
      <div className="hidden md:flex gap-8 items-center">
        <Link href="/catalog" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Catalog</Link>
        <Link href="/workflows" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Workflows</Link>
        <Link href="/settings" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Settings</Link>
        <ConnectionDialog />
      </div>

      {/* Mobile Nav */}
      <div className="md:hidden flex items-center gap-2">
        <ConnectionDialog />
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="w-6 h-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[280px] bg-card border-border">
            <SheetHeader className="text-left mb-8">
              <SheetTitle className="flex items-center gap-2">
                <Database className="w-5 h-5 text-primary" />
                Navigation
              </SheetTitle>
            </SheetHeader>
            <div className="flex flex-col gap-6">
              <Link href="/catalog" className="text-lg font-medium hover:text-primary transition-colors">Catalog</Link>
              <Link href="/workflows" className="text-lg font-medium hover:text-primary transition-colors">Workflows</Link>
              <Link href="/settings" className="text-lg font-medium hover:text-primary transition-colors">Settings</Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
