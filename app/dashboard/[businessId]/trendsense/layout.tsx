"use client";

import { use } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Activity, TrendingUp, BarChart3, Target, Zap, Brain, Users, Settings, RefreshCw } from "lucide-react";

interface TrendSenseLayoutProps {
  children: React.ReactNode;
  params: Promise<{ businessId: string }>;
}

export default function TrendSenseLayout({ children, params }: TrendSenseLayoutProps) {
  const { businessId } = use(params);
  const pathname = usePathname();

  const subNavItems = [
    { href: `/dashboard/${businessId}/trendsense`, label: "Overview", icon: TrendingUp, exact: true },
    { href: `/dashboard/${businessId}/trendsense/sync`, label: "Sync Data", icon: RefreshCw },
    { href: `/dashboard/${businessId}/trendsense/signals`, label: "Signals", icon: Activity },
    { href: `/dashboard/${businessId}/trendsense/trends`, label: "Trends", icon: TrendingUp },
    { href: `/dashboard/${businessId}/trendsense/forecasting`, label: "Forecasting", icon: BarChart3 },
    { href: `/dashboard/${businessId}/trendsense/opportunities`, label: "Opportunities", icon: Zap },
    { href: `/dashboard/${businessId}/trendsense/recommendations`, label: "Recommendations", icon: Target },
    { href: `/dashboard/${businessId}/trendsense/attribution`, label: "Attribution", icon: Brain },
    { href: `/dashboard/${businessId}/trendsense/competitors`, label: "Competitors", icon: Users },
    { href: `/dashboard/${businessId}/trendsense/monitoring`, label: "Monitoring", icon: Settings },
  ];

  // Add development tools
  if (process.env.NODE_ENV === 'development') {
    subNavItems.push(
      { 
        href: `/dashboard/${businessId}/trendsense/diagnostics`, 
        label: "Diagnostics", 
        icon: Settings 
      },
      { 
        href: `/dashboard/${businessId}/trendsense/api-test`, 
        label: "API Test", 
        icon: Settings 
      }
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Sub-navigation */}
      <div className="border-b bg-muted/40">
        <div className="flex overflow-x-auto scrollbar-hide px-8 py-3 gap-1">
          {subNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.exact 
              ? pathname === item.href 
              : pathname.startsWith(item.href) && pathname !== `/dashboard/${businessId}/trendsense`;
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        {children}
      </div>
    </div>
  );
}
