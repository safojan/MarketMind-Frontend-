"use client"

import { use, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { campaignApi } from "@/lib/api-client"
import { ArrowLeft, Loader2, X } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const OBJECTIVES = [
  "Brand Awareness",
  "Lead Generation",
  "Sales Conversion",
  "Website Traffic",
  "Engagement",
  "App Installs",
  "Video Views",
  "Store Visits",
]

const CHANNELS = [
  "Facebook Ads",
  "Instagram Ads",
  "Google Ads",
  "LinkedIn Ads",
  "TikTok Ads",
  "Twitter Ads",
  "Email Marketing",
  "Content Marketing",
  "SEO",
  "Influencer Marketing",
]

export default function NewCampaignPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: businessId } = use(params)
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: "",
    objective: "",
    budget: "",
    startDate: "",
    endDate: "",
    targetAudience: "",
    channels: [] as string[],
  })

  const handleSubmit = async () => {
    setLoading(true)
    try {
      const response = await campaignApi.create({
        businessId,
        name: formData.name,
        objective: formData.objective,
        budget: Number.parseFloat(formData.budget),
        duration: {
          start: formData.startDate,
          end: formData.endDate,
        },
        targetAudience: formData.targetAudience,
        channels: formData.channels,
        status: "draft",
      })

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
        description: "Campaign created successfully",
      })

      router.push(`/business/${businessId}?tab=campaigns`)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create campaign",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const toggleChannel = (channel: string) => {
    setFormData((prev) => ({
      ...prev,
      channels: prev.channels.includes(channel)
        ? prev.channels.filter((c) => c !== channel)
        : [...prev.channels, channel],
    }))
  }

  const canProceedStep1 = formData.name && formData.objective && formData.budget
  const canProceedStep2 = formData.startDate && formData.endDate && formData.targetAudience
  const canSubmit = formData.channels.length > 0

  return (
    <div className="container max-w-4xl py-8">
      <Button variant="ghost" onClick={() => router.push(`/business/${businessId}`)} className="mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Business
      </Button>

      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight">Create New Campaign</h1>
        <p className="mt-2 text-muted-foreground">Plan your marketing campaign with AI-powered insights</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className={`h-2 flex-1 rounded-full ${step >= 1 ? "bg-primary" : "bg-muted"}`} />
            <div className={`h-2 flex-1 rounded-full ${step >= 2 ? "bg-primary" : "bg-muted"}`} />
            <div className={`h-2 flex-1 rounded-full ${step >= 3 ? "bg-primary" : "bg-muted"}`} />
          </div>
          <CardTitle className="mt-4">
            {step === 1 && "Campaign Basics"}
            {step === 2 && "Timeline & Audience"}
            {step === 3 && "Marketing Channels"}
          </CardTitle>
          <CardDescription>
            {step === 1 && "Define your campaign name, objective, and budget"}
            {step === 2 && "Set campaign duration and target audience"}
            {step === 3 && "Select marketing channels for your campaign"}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Step 1: Basics */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Campaign Name *</Label>
                <Input
                  id="name"
                  placeholder="Summer Sale 2024"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="objective">Campaign Objective *</Label>
                <Select
                  value={formData.objective}
                  onValueChange={(value) => setFormData({ ...formData, objective: value })}
                >
                  <SelectTrigger id="objective">
                    <SelectValue placeholder="Select objective" />
                  </SelectTrigger>
                  <SelectContent>
                    {OBJECTIVES.map((obj) => (
                      <SelectItem key={obj} value={obj}>
                        {obj}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="budget">Total Budget (USD) *</Label>
                <Input
                  id="budget"
                  type="number"
                  placeholder="10000"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                />
              </div>
            </div>
          )}

          {/* Step 2: Timeline & Audience */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="startDate">Start Date *</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="endDate">End Date *</Label>
                  <Input
                    id="endDate"
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="targetAudience">Target Audience *</Label>
                <Textarea
                  id="targetAudience"
                  placeholder="Describe your target audience for this campaign..."
                  rows={6}
                  value={formData.targetAudience}
                  onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                />
                <p className="text-sm text-muted-foreground">
                  Be specific about demographics, interests, and behaviors
                </p>
              </div>
            </div>
          )}

          {/* Step 3: Channels */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Marketing Channels *</Label>
                <p className="text-sm text-muted-foreground">Select all channels you want to use</p>
                <div className="grid gap-3 md:grid-cols-2">
                  {CHANNELS.map((channel) => (
                    <Button
                      key={channel}
                      type="button"
                      variant={formData.channels.includes(channel) ? "default" : "outline"}
                      className="justify-start"
                      onClick={() => toggleChannel(channel)}
                    >
                      {channel}
                    </Button>
                  ))}
                </div>
              </div>

              {formData.channels.length > 0 && (
                <div className="rounded-lg border bg-muted/50 p-4">
                  <h4 className="mb-2 text-sm font-medium">Selected Channels</h4>
                  <div className="flex flex-wrap gap-2">
                    {formData.channels.map((channel) => (
                      <Badge key={channel} variant="secondary" className="gap-1">
                        {channel}
                        <X className="h-3 w-3 cursor-pointer" onClick={() => toggleChannel(channel)} />
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between gap-3 pt-4">
            <Button variant="outline" onClick={() => setStep(Math.max(1, step - 1))} disabled={step === 1 || loading}>
              Back
            </Button>

            {step < 3 ? (
              <Button
                onClick={() => setStep(step + 1)}
                disabled={(step === 1 && !canProceedStep1) || (step === 2 && !canProceedStep2)}
              >
                Continue
              </Button>
            ) : (
              <Button onClick={handleSubmit} disabled={loading || !canSubmit}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Create Campaign
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
