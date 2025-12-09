"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { campaignApi } from "@/lib/api-client"
import type { Campaign } from "@/lib/types"
import { Calendar, Loader2 } from "lucide-react"
import { CampaignCard } from "@/components/campaign/campaign-card"

export default function CampaignsPage() {
  const router = useRouter()
  const [campaigns, setCampaigns] = useState<Campaign[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadCampaigns()
  }, [])

  const loadCampaigns = async () => {
    setLoading(true)
    const response = await campaignApi.getAll()
    if (response.data) {
      setCampaigns(response.data)
    }
    setLoading(false)
  }

  const filterByStatus = (status: string) => {
    if (status === "all") return campaigns
    return campaigns.filter((c) => c.status === status)
  }

  if (loading) {
    return (
      <div className="container flex min-h-[60vh] items-center justify-center py-8">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight">All Campaigns</h1>
        <p className="mt-2 text-muted-foreground">View and manage all your marketing campaigns</p>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList>
          <TabsTrigger value="all">All ({campaigns.length})</TabsTrigger>
          <TabsTrigger value="active">Active ({filterByStatus("active").length})</TabsTrigger>
          <TabsTrigger value="draft">Draft ({filterByStatus("draft").length})</TabsTrigger>
          <TabsTrigger value="paused">Paused ({filterByStatus("paused").length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({filterByStatus("completed").length})</TabsTrigger>
        </TabsList>

        {["all", "active", "draft", "paused", "completed"].map((status) => (
          <TabsContent key={status} value={status}>
            {filterByStatus(status).length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Calendar className="mb-4 h-12 w-12 text-muted-foreground" />
                  <h3 className="mb-2 text-lg font-semibold">No {status !== "all" ? status : ""} campaigns</h3>
                  <p className="text-center text-sm text-muted-foreground">
                    {status === "all"
                      ? "Get started by creating your first campaign"
                      : `No campaigns with ${status} status`}
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filterByStatus(status).map((campaign) => (
                  <CampaignCard key={campaign.id} campaign={campaign} />
                ))}
              </div>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
