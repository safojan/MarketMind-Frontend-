"use client"

import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Campaign } from "@/lib/types"
import { Calendar, DollarSign, Target } from "lucide-react"

interface CampaignCardProps {
  campaign: Campaign
  compact?: boolean
}

export function CampaignCard({ campaign, compact = false }: CampaignCardProps) {
  const router = useRouter()

  const statusColors = {
    draft: "bg-gray-500",
    active: "bg-green-500",
    paused: "bg-yellow-500",
    completed: "bg-blue-500",
  }

  if (compact) {
    return (
      <div
        className="flex cursor-pointer items-center justify-between rounded-lg border p-4 transition-colors hover:bg-muted/50"
        onClick={() => router.push(`/campaigns/${campaign.id}`)}
      >
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h4 className="font-semibold">{campaign.name}</h4>
            <Badge variant="outline" className="text-xs">
              {campaign.status}
            </Badge>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">{campaign.objective}</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium">${campaign.budget.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground">{campaign.channels.length} channels</p>
        </div>
      </div>
    )
  }

  return (
    <Card
      className="cursor-pointer transition-shadow hover:shadow-lg"
      onClick={() => router.push(`/campaigns/${campaign.id}`)}
    >
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg">{campaign.name}</CardTitle>
            <div className="mt-2 flex items-center gap-2">
              <div className={`h-2 w-2 rounded-full ${statusColors[campaign.status]}`} />
              <span className="text-sm capitalize text-muted-foreground">{campaign.status}</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="line-clamp-2 text-sm text-muted-foreground">{campaign.objective}</p>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <DollarSign className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">${campaign.budget.toLocaleString()}</span>
            <span className="text-muted-foreground">budget</span>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">
              {new Date(campaign.duration.start).toLocaleDateString()} -{" "}
              {new Date(campaign.duration.end).toLocaleDateString()}
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <Target className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">{campaign.channels.length} channels</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1">
          {campaign.channels.map((channel) => (
            <Badge key={channel} variant="secondary" className="text-xs">
              {channel}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
