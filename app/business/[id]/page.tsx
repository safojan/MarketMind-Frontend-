"use client"

import { use, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { businessApi, campaignApi, audienceApi } from "@/lib/api-client"
import type { Business, Campaign, Audience } from "@/lib/types"
import {
  ArrowLeft,
  Building2,
  ExternalLink,
  Pencil,
  Plus,
  TrendingUp,
  Users,
  Target,
  Calendar,
  DollarSign,
  Loader2,
} from "lucide-react"
import { EditBusinessDialog } from "@/components/business/edit-business-dialog"
import { CampaignCard } from "@/components/campaign/campaign-card"
import { AudienceCard } from "@/components/audience/audience-card"

export default function BusinessDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const [business, setBusiness] = useState<Business | null>(null)
  const [campaigns, setCampaigns] = useState<Campaign[]>([])
  const [audiences, setAudiences] = useState<Audience[]>([])
  const [loading, setLoading] = useState(true)
  const [showEditDialog, setShowEditDialog] = useState(false)

  useEffect(() => {
    loadData()
  }, [id])

  const loadData = async () => {
    setLoading(true)
    const [businessRes, campaignsRes, audiencesRes] = await Promise.all([
      businessApi.getById(id),
      campaignApi.getAll(id),
      audienceApi.getAll(id),
    ])

    if (businessRes.data) setBusiness(businessRes.data)
    if (campaignsRes.data) setCampaigns(campaignsRes.data)
    if (audiencesRes.data) setAudiences(audiencesRes.data)
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="container flex min-h-[60vh] items-center justify-center py-8">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (!business) {
    return (
      <div className="container py-8">
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Building2 className="mb-4 h-12 w-12 text-muted-foreground" />
            <h3 className="mb-2 text-lg font-semibold">Business not found</h3>
            <Button onClick={() => router.push("/")} className="mt-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Businesses
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const activeCampaigns = campaigns.filter((c) => c.status === "active").length
  const totalBudget = campaigns.reduce((sum, c) => sum + c.budget, 0)

  return (
    <div className="container py-8">
      {/* Header */}
      <div className="mb-8">
        <Button variant="ghost" onClick={() => router.push("/")} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Businesses
        </Button>

        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10">
              <Building2 className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight">{business.name}</h1>
              <div className="mt-2 flex items-center gap-3">
                <Badge variant="secondary">{business.industry}</Badge>
                {business.website && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 gap-1 px-2"
                    onClick={() => window.open(business.website, "_blank")}
                  >
                    <ExternalLink className="h-3 w-3" />
                    <span className="text-xs">Visit Website</span>
                  </Button>
                )}
              </div>
            </div>
          </div>

          <Button onClick={() => setShowEditDialog(true)}>
            <Pencil className="mr-2 h-4 w-4" />
            Edit Business
          </Button>
        </div>

        <p className="mt-4 max-w-3xl text-muted-foreground">{business.description}</p>
      </div>

      {/* Stats */}
      <div className="mb-8 grid gap-6 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Campaigns</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{campaigns.length}</div>
            <p className="text-xs text-muted-foreground">{activeCampaigns} active</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Budget</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalBudget.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Across all campaigns</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Audiences</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{audiences.length}</div>
            <p className="text-xs text-muted-foreground">Defined segments</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Goals</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{business.goals.length}</div>
            <p className="text-xs text-muted-foreground">Marketing objectives</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="campaigns">Campaigns ({campaigns.length})</TabsTrigger>
          <TabsTrigger value="audiences">Audiences ({audiences.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Target Audience */}
          <Card>
            <CardHeader>
              <CardTitle>Target Audience</CardTitle>
              <CardDescription>Primary customer profile for this business</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed">{business.targetAudience}</p>
            </CardContent>
          </Card>

          {/* Marketing Goals */}
          <Card>
            <CardHeader>
              <CardTitle>Marketing Goals</CardTitle>
              <CardDescription>Key objectives for marketing campaigns</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {business.goals.map((goal) => (
                  <Badge key={goal} variant="secondary" className="px-3 py-1">
                    {goal}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Recent Campaigns</CardTitle>
                  <CardDescription>Latest campaign activity</CardDescription>
                </div>
                <Button size="sm" onClick={() => router.push(`/business/${id}/campaigns/new`)}>
                  <Plus className="mr-2 h-4 w-4" />
                  New Campaign
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {campaigns.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <Calendar className="mb-3 h-10 w-10 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">No campaigns yet</p>
                  <Button
                    size="sm"
                    variant="outline"
                    className="mt-3 bg-transparent"
                    onClick={() => router.push(`/business/${id}/campaigns/new`)}
                  >
                    Create your first campaign
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  {campaigns.slice(0, 3).map((campaign) => (
                    <CampaignCard key={campaign.id} campaign={campaign} compact />
                  ))}
                  {campaigns.length > 3 && (
                    <Button
                      variant="ghost"
                      className="w-full"
                      onClick={() => router.push(`/business/${id}?tab=campaigns`)}
                    >
                      View all {campaigns.length} campaigns
                    </Button>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="campaigns" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Campaigns</h2>
              <p className="text-sm text-muted-foreground">Manage your marketing campaigns</p>
            </div>
            <Button onClick={() => router.push(`/business/${id}/campaigns/new`)}>
              <Plus className="mr-2 h-4 w-4" />
              New Campaign
            </Button>
          </div>

          {campaigns.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Calendar className="mb-4 h-12 w-12 text-muted-foreground" />
                <h3 className="mb-2 text-lg font-semibold">No campaigns yet</h3>
                <p className="mb-4 text-center text-sm text-muted-foreground">
                  Start planning your first marketing campaign
                </p>
                <Button onClick={() => router.push(`/business/${id}/campaigns/new`)}>
                  <Plus className="mr-2 h-4 w-4" />
                  Create Campaign
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {campaigns.map((campaign) => (
                <CampaignCard key={campaign.id} campaign={campaign} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="audiences" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Audiences</h2>
              <p className="text-sm text-muted-foreground">Define and manage target audience segments</p>
            </div>
            <Button onClick={() => router.push(`/business/${id}/audiences/new`)}>
              <Plus className="mr-2 h-4 w-4" />
              New Audience
            </Button>
          </div>

          {audiences.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Users className="mb-4 h-12 w-12 text-muted-foreground" />
                <h3 className="mb-2 text-lg font-semibold">No audiences yet</h3>
                <p className="mb-4 text-center text-sm text-muted-foreground">
                  Create audience segments for targeted campaigns
                </p>
                <Button onClick={() => router.push(`/business/${id}/audiences/new`)}>
                  <Plus className="mr-2 h-4 w-4" />
                  Create Audience
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {audiences.map((audience) => (
                <AudienceCard key={audience.id} audience={audience} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      <EditBusinessDialog
        business={business}
        open={showEditDialog}
        onOpenChange={setShowEditDialog}
        onUpdate={loadData}
      />
    </div>
  )
}
