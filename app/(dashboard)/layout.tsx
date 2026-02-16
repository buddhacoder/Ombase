'use client';

import { Sidebar } from '@/components/dashboard/sidebar';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';
import { useState } from 'react';
import { ModeToggle } from '@/components/mode-toggle';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <aside className="w-72 hidden md:block shrink-0">
        <Sidebar />
      </aside>

      {/* Mobile Sidebar */}
      <div className="md:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="fixed top-6 left-6 z-50">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-72 bg-background">
            <Sidebar />
          </SheetContent>
        </Sheet>
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-24 border-b border-border/10 flex items-center px-8 justify-between bg-background/50 backdrop-blur-md sticky top-0 z-40">
           <div className="md:hidden" /> {/* Spacer for mobile menu button */}
           <div className="flex items-center gap-4 ml-auto">
              <ModeToggle />
           </div>
        </header>
        <div className="flex-1 p-8 md:p-12 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
