"use client"

import { use, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { audienceApi, businessApi } from "@/lib/api-client"
import type { Audience, Business } from "@/lib/types"
import { ArrowLeft, Users, MapPin, Heart, Activity, Pencil, Loader2 } from "lucide-react"

export default function AudienceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const [audience, setAudience] = useState<Audience | null>(null)
  const [business, setBusiness] = useState<Business | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [id])

  const loadData = async () => {
    setLoading(true)
    const audienceRes = await audienceApi.getById(id)
    if (audienceRes.data) {
      setAudience(audienceRes.data)
      const businessRes = await businessApi.getById(audienceRes.data.businessId)
      if (businessRes.data) {
        setBusiness(businessRes.data)
      }
    }
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="container flex min-h-[60vh] items-center justify-center py-8">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (!audience) {
    return (
      <div className="container py-8">
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Users className="mb-4 h-12 w-12 text-muted-foreground" />
            <h3 className="mb-2 text-lg font-semibold">Audience not found</h3>
            <Button onClick={() => router.push("/audiences")} className="mt-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Audiences
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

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
            <h1 className="text-4xl font-bold tracking-tight">{audience.name}</h1>
            {business && (
              <p className="mt-2 text-muted-foreground">
                Audience for{" "}
                <Button
                  variant="link"
                  className="h-auto p-0 text-muted-foreground underline"
                  onClick={() => router.push(`/business/${business.id}`)}
                >
                  {business.name}
                </Button>
              </p>
            )}
            {audience.size && (
              <div className="mt-3 flex items-center gap-2 text-lg text-muted-foreground">
                <Users className="h-5 w-5" />
                <span className="font-medium">{audience.size.toLocaleString()} people</span>
              </div>
            )}
          </div>

          <Button>
            <Pencil className="mr-2 h-4 w-4" />
            Edit Audience
          </Button>
        </div>
      </div>

      {/* Description */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Description</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="leading-relaxed text-muted-foreground">{audience.description}</p>
        </CardContent>
      </Card>

      {/* Demographics */}
      <div className="mb-8 grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Demographics</CardTitle>
            <CardDescription>Age, gender, and location information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {audience.demographics.ageRange && (
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Age Range</span>
                <span className="font-medium">
                  {audience.demographics.ageRange.min} - {audience.demographics.ageRange.max} years
                </span>
              </div>
            )}

            {audience.demographics.gender && audience.demographics.gender.length > 0 && (
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Gender</span>
                <div className="flex gap-1">
                  {audience.demographics.gender.map((gender) => (
                    <Badge key={gender} variant="secondary">
                      {gender}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {audience.demographics.locations && audience.demographics.locations.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>Locations</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {audience.demographics.locations.map((location) => (
                    <Badge key={location} variant="outline">
                      {location}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Audience Insights</CardTitle>
            <CardDescription>Key characteristics and metrics</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Total Size</span>
              <span className="font-medium">{audience.size?.toLocaleString() || "Not specified"}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Interests</span>
              <span className="font-medium">{audience.interests?.length || 0} selected</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Behaviors</span>
              <span className="font-medium">{audience.behaviors?.length || 0} selected</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Locations</span>
              <span className="font-medium">{audience.demographics.locations?.length || 0} regions</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Interests & Behaviors */}
      <div className="grid gap-6 md:grid-cols-2">
        {audience.interests && audience.interests.length > 0 && (
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-primary" />
                <CardTitle>Interests</CardTitle>
              </div>
              <CardDescription>Topics and categories of interest</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {audience.interests.map((interest) => (
                  <Badge key={interest} variant="secondary" className="px-3 py-1">
                    {interest}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {audience.behaviors && audience.behaviors.length > 0 && (
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary" />
                <CardTitle>Behaviors</CardTitle>
              </div>
              <CardDescription>Behavioral characteristics and patterns</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {audience.behaviors.map((behavior) => (
                  <Badge key={behavior} variant="secondary" className="px-3 py-1">
                    {behavior}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
