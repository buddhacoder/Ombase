'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/logo';
import {
  Building2,
  Users,
  LineChart,
  ShieldCheck,
  TrendingUp,
  Settings,
  Briefcase,
} from 'lucide-react';

const navigation = [
  { name: 'Portfolio', href: '/portfolio', icon: Briefcase },
  { name: 'Properties', href: '/properties', icon: Building2 },
  { name: 'Tenants', href: '/tenants', icon: Users },
  { name: 'Financials', href: '/financials', icon: LineChart },
  { name: 'Compliance', href: '/compliance', icon: ShieldCheck },
  { name: 'Market Data', href: '/market', icon: TrendingUp },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col bg-background text-foreground border-r border-border/10">
      <div className="flex h-24 items-center px-8 border-b border-border/10">
        <Link href="/">
          <Logo iconClassName="w-8 h-8 rounded-lg" className="gap-3" />
        </Link>
      </div>
      <div className="flex-1 overflow-y-auto py-8 px-4">
        <nav className="space-y-2">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'flex items-center gap-4 px-4 py-3 text-sm font-medium rounded-lg transition-all duration-300',
                  isActive
                    ? 'bg-primary text-primary-foreground shadow-lg shadow-gold/10'
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                )}
              >
                <item.icon className={cn('h-5 w-5', isActive ? 'text-primary-foreground' : 'text-gold/60')} />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="p-6 border-t border-border/10">
        <div className="flex items-center gap-4 px-2 py-2">
          <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-sm font-bold text-primary border border-stone/20">
            JD
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate">John Doe</p>
            <p className="text-xs text-muted-foreground truncate">john@example.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
