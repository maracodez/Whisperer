
'use client';

import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Database, ShieldCheck, Loader2, CheckCircle2 } from 'lucide-react';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { useToast } from '@/hooks/use-toast';

export function ConnectionDialog() {
  const [open, setOpen] = useState(false);
  const [url, setUrl] = useState('');
  const [token, setToken] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const db = useFirestore();
  const { toast } = useToast();

  const handleSave = async () => {
    if (!url || !token) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please provide both the API URL and JWT Token.",
      });
      return;
    }

    setIsSaving(true);
    try {
      await setDoc(doc(db, 'settings', 'openmetadata'), {
        url,
        token,
        updatedAt: serverTimestamp(),
      });
      
      toast({
        title: "Connection Saved",
        description: "OpenMetadata credentials have been updated.",
      });
      setOpen(false);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Error Saving",
        description: "Failed to save settings to Firestore.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="secondary" className="gap-2">
          <Database className="w-4 h-4" />
          Connect OpenMetadata
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-accent" />
            OM Connection Settings
          </DialogTitle>
          <DialogDescription>
            Enter your OpenMetadata instance details to fetch real column-level lineage.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="url">API Server URL</Label>
            <Input 
              id="url" 
              placeholder="https://sandbox.open-metadata.org/api" 
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="token">JWT API Token</Label>
            <Input 
              id="token" 
              type="password" 
              placeholder="eyJhbGci..." 
              value={token}
              onChange={(e) => setToken(e.target.value)}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleSave} disabled={isSaving}>
            {isSaving ? <Loader2 className="animate-spin mr-2" /> : <CheckCircle2 className="mr-2 w-4 h-4" />}
            Save Configuration
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
