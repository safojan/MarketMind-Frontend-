"use client"

import Link from "next/link"
import { Building2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Building2 className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold">CampaignBuilder</span>
        </Link>

        <nav className="flex items-center gap-6">
          <Link href="/" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            Businesses
          </Link>
          <Link
            href="/campaigns"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Campaigns
          </Link>
          <Link
            href="/audiences"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Audiences
          </Link>
        </nav>

        <Button variant="outline" size="sm">
          Sign In
        </Button>
      </div>
    </header>
  )
}
