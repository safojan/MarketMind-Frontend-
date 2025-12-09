"use client"

import { use, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { campaignApi, businessApi } from "@/lib/api-client"
import type { Campaign, Business } from "@/lib/types"
import { ArrowLeft, Calendar, DollarSign, Target, Users, Pencil, Play, Pause, CheckCircle, Loader2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function CampaignDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const { toast } = useToast()
  const [campaign, setCampaign] = useState<Campaign | null>(null)
  const [business, setBusiness] = useState<Business | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [id])

  const loadData = async () => {
    setLoading(true)
    const campaignRes = await campaignApi.getById(id)
    if (campaignRes.data) {
      setCampaign(campaignRes.data)
      const businessRes = await businessApi.getById(campaignRes.data.businessId)
      if (businessRes.data) {
        setBusiness(businessRes.data)
      }
    }
    setLoading(false)
  }

  const updateStatus = async (status: Campaign["status"]) => {
    if (!campaign) return

    const response = await campaignApi.update(campaign.id, { status })
    if (response.error) {
      toast({
        title: "Error",
        description: response.error,
        variant: "destructive",
      })
      return
    }

    toast({
      title: "Success!",
      description: `Campaign ${status}`,
    })
    loadData()
  }

  if (loading) {
    return (
      <div className="container flex min-h-[60vh] items-center justify-center py-8">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (!campaign) {
    return (
      <div className="container py-8">
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Calendar className="mb-4 h-12 w-12 text-muted-foreground" />
            <h3 className="mb-2 text-lg font-semibold">Campaign not found</h3>
            <Button onClick={() => router.push("/campaigns")} className="mt-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Campaigns
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const statusColors = {
    draft: "bg-gray-500",
    active: "bg-green-500",
    paused: "bg-yellow-500",
    completed: "bg-blue-500",
  }

  const duration = Math.ceil(
    (new Date(campaign.duration.end).getTime() - new Date(campaign.duration.start).getTime()) / (1000 * 60 * 60 * 24),
  )

  return (
    <div className="container py-8">
      <Button variant="ghost" onClick={() => router.back()} className="mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back
      </Button>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-4xl font-bold tracking-tight">{campaign.name}</h1>
              <div className="flex items-center gap-2">
                <div className={`h-2 w-2 rounded-full ${statusColors[campaign.status]}`} />
                <Badge variant="outline" className="capitalize">
                  {campaign.status}
                </Badge>
              </div>
            </div>
            {business && (
              <p className="mt-2 text-muted-foreground">
                Campaign for{" "}
                <Button
                  variant="link"
                  className="h-auto p-0 text-muted-foreground underline"
                  onClick={() => router.push(`/business/${business.id}`)}
                >
                  {business.name}
                </Button>
              </p>
            )}
          </div>

          <div className="flex gap-2">
            {campaign.status === "draft" && (
              <Button onClick={() => updateStatus("active")}>
                <Play className="mr-2 h-4 w-4" />
                Launch Campaign
              </Button>
            )}
            {campaign.status === "active" && (
              <Button variant="outline" onClick={() => updateStatus("paused")}>
                <Pause className="mr-2 h-4 w-4" />
                Pause
              </Button>
            )}
            {campaign.status === "paused" && (
              <>
                <Button onClick={() => updateStatus("active")}>
                  <Play className="mr-2 h-4 w-4" />
                  Resume
                </Button>
                <Button variant="outline" onClick={() => updateStatus("completed")}>
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Complete
                </Button>
              </>
            )}
            <Button variant="outline">
              <Pencil className="mr-2 h-4 w-4" />
              Edit
            </Button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mb-8 grid gap-6 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Budget</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${campaign.budget.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Total allocated</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Duration</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{duration} days</div>
            <p className="text-xs text-muted-foreground">Campaign length</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Channels</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{campaign.channels.length}</div>
            <p className="text-xs text-muted-foreground">Marketing channels</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Objective</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold">{campaign.objective}</div>
            <p className="text-xs text-muted-foreground">Primary goal</p>
          </CardContent>
        </Card>
      </div>

      {/* Details */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Campaign Timeline</CardTitle>
            <CardDescription>Start and end dates for this campaign</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Start Date</span>
              <span className="font-medium">{new Date(campaign.duration.start).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">End Date</span>
              <span className="font-medium">{new Date(campaign.duration.end).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Duration</span>
              <span className="font-medium">{duration} days</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Marketing Channels</CardTitle>
            <CardDescription>Platforms and channels for this campaign</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {campaign.channels.map((channel) => (
                <Badge key={channel} variant="secondary" className="px-3 py-1">
                  {channel}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Target Audience</CardTitle>
            <CardDescription>Audience profile for this campaign</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed">{campaign.targetAudience}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
