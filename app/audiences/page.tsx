"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { audienceApi } from "@/lib/api-client"
import type { Audience } from "@/lib/types"
import { Users, Loader2 } from "lucide-react"
import { AudienceCard } from "@/components/audience/audience-card"

export default function AudiencesPage() {
  const router = useRouter()
  const [audiences, setAudiences] = useState<Audience[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadAudiences()
  }, [])

  const loadAudiences = async () => {
    setLoading(true)
    const response = await audienceApi.getAll()
    if (response.data) {
      setAudiences(response.data)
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

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight">All Audiences</h1>
        <p className="mt-2 text-muted-foreground">View and manage all your audience segments</p>
      </div>

      {audiences.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Users className="mb-4 h-12 w-12 text-muted-foreground" />
            <h3 className="mb-2 text-lg font-semibold">No audiences yet</h3>
            <p className="text-center text-sm text-muted-foreground">
              Create audience segments to target your campaigns effectively
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {audiences.map((audience) => (
            <AudienceCard key={audience.id} audience={audience} />
          ))}
        </div>
      )}
    </div>
  )
}
