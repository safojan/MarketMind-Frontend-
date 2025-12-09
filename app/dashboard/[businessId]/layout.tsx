"use client";

import { use, useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Building2,
  Package,
  Target,
  Users,
  Loader2,
  Home,
  Sparkles,
  TrendingUp,
  Wand2,
} from "lucide-react";
import { apiClient } from "@/lib/api-client";
import type { Business } from "@/lib/types";

interface DashboardLayoutProps {
  children: React.ReactNode;
  params: Promise<{ businessId: string }>;
}

export default function DashboardLayout({ children, params }: DashboardLayoutProps) {
  const { businessId } = use(params);
  const router = useRouter();
  const pathname = usePathname();
  const [business, setBusiness] = useState<Business | null>(null);
  const [loading, setLoading] = useState(true);
  const [scrapeStatus, setScrapeStatus] = useState<string | null>(null);

  useEffect(() => {
    loadBusiness();
  }, [businessId]);

  const loadBusiness = async () => {
    try {
      const response = await apiClient.getBusiness(Number(businessId));
      if (response.success) {
        setBusiness(response.business);
        
        // Check if there's an active crawl job
        if (response.business.recent_crawls && response.business.recent_crawls.length > 0) {
          const latestCrawl = response.business.recent_crawls[0];
          if (latestCrawl.status === "processing" || latestCrawl.status === "queued") {
            setScrapeStatus(latestCrawl.status);
            // Poll for updates
            pollScrapeJob(latestCrawl.job_id);
          }
        }
      }
    } catch (error) {
      console.error("Failed to load business:", error);
    } finally {
      setLoading(false);
    }
  };

  const pollScrapeJob = async (jobId: string) => {
    const maxAttempts = 60;
    let attempts = 0;

    const poll = async () => {
      if (attempts >= maxAttempts) {
        setScrapeStatus(null);
        return;
      }

      try {
        const response = await apiClient.getScrapeStatus(jobId);
        const job = response.job;

        if (job.status === "completed" || job.status === "failed") {
          setScrapeStatus(null);
          loadBusiness(); // Reload business data
          return;
        }

        setScrapeStatus(job.status);
        attempts++;
        setTimeout(poll, 5000);
      } catch (error) {
        console.error("Polling error:", error);
        setScrapeStatus(null);
      }
    };

    poll();
  };

  const navItems = [
    { href: `/dashboard/${businessId}`, label: "Business Profile", icon: Home },
    { href: `/dashboard/${businessId}/products`, label: "Products & Services", icon: Package },
    { href: `/dashboard/${businessId}/recommendations`, label: "Recommendations", icon: Sparkles },
    { href: `/dashboard/${businessId}/audiences`, label: "Audiences", icon: Users },
    { href: `/dashboard/${businessId}/planning`, label: "Planning", icon: Target },
    { href: `/dashboard/${businessId}/trendsense`, label: "TrendSense", icon: TrendingUp },
    { href: `/dashboard/${businessId}/creative`, label: "AI Creative", icon: Wand2 },
  ];

  if (loading) {
    return (
      <div className="flex h-screen">
        <div className="w-64 border-r bg-muted/40 p-6">
          <Skeleton className="h-8 w-full mb-6" />
          <div className="space-y-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} className="h-10 w-full" />
            ))}
          </div>
        </div>
        <div className="flex-1 p-8">
          <Skeleton className="h-12 w-64 mb-4" />
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  if (!business) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <Building2 className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
          <h2 className="text-2xl font-bold mb-2">Business not found</h2>
          <Button onClick={() => router.push("/")}>Go Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r bg-muted/40 flex flex-col">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-2 mb-6">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Building2 className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">Dashboard</span>
          </Link>

          <div className="mb-4">
            <h3 className="font-semibold text-sm mb-1 truncate">{business.name}</h3>
            <p className="text-xs text-muted-foreground truncate">{business.industry}</p>
            {scrapeStatus && (
              <Badge variant="secondary" className="mt-2 gap-1">
                <Loader2 className="h-3 w-3 animate-spin" />
                {scrapeStatus}
              </Badge>
            )}
          </div>
        </div>

        <Separator />

        <ScrollArea className="flex-1 px-3 py-4">
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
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
          </nav>
        </ScrollArea>

        <Separator />

        <div className="p-4">
          <Button variant="outline" size="sm" className="w-full" onClick={() => router.push("/")}>
            Back to Home
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
}
