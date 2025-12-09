"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { businessApi } from "@/lib/api-client"
import type { Business } from "@/lib/types"
import { Building2, ExternalLink, Loader2 } from "lucide-react"

export function BusinessList() {
  const router = useRouter()
  const [businesses, setBusinesses] = useState<Business[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadBusinesses()
  }, [])

  const loadBusinesses = async () => {
    setLoading(true)
    const response = await businessApi.getAll()
    if (response.data) {
      setBusinesses(response.data)
    }
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (businesses.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Building2 className="mb-4 h-12 w-12 text-muted-foreground" />
          <h3 className="mb-2 text-lg font-semibold">No businesses yet</h3>
          <p className="text-center text-sm text-muted-foreground">Get started by adding your first business profile</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {businesses.map((business) => (
        <Card
          key={business.id}
          className="cursor-pointer transition-shadow hover:shadow-lg"
          onClick={() => router.push(`/business/${business.id}`)}
        >
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Building2 className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-lg">{business.name}</CardTitle>
                  <Badge variant="secondary" className="mt-1">
                    {business.industry}
                  </Badge>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">{business.description}</p>

            <div className="space-y-2">
              <div className="flex flex-wrap gap-1">
                {business.goals.slice(0, 3).map((goal) => (
                  <Badge key={goal} variant="outline" className="text-xs">
                    {goal}
                  </Badge>
                ))}
                {business.goals.length > 3 && (
                  <Badge variant="outline" className="text-xs">
                    +{business.goals.length - 3}
                  </Badge>
                )}
              </div>

              {business.website && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-full justify-start px-2"
                  onClick={(e) => {
                    e.stopPropagation()
                    window.open(business.website, "_blank")
                  }}
                >
                  <ExternalLink className="mr-2 h-3 w-3" />
                  <span className="truncate text-xs">{business.website}</span>
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
