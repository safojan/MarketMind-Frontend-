"use client"

import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Audience } from "@/lib/types"
import { Users, MapPin, Heart } from "lucide-react"

interface AudienceCardProps {
  audience: Audience
}

export function AudienceCard({ audience }: AudienceCardProps) {
  const router = useRouter()

  return (
    <Card
      className="cursor-pointer transition-shadow hover:shadow-lg"
      onClick={() => router.push(`/audiences/${audience.id}`)}
    >
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg">{audience.name}</CardTitle>
            {audience.size && (
              <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="h-4 w-4" />
                <span>{audience.size.toLocaleString()} people</span>
              </div>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="line-clamp-2 text-sm text-muted-foreground">{audience.description}</p>

        <div className="space-y-2">
          {audience.demographics.ageRange && (
            <div className="flex items-center gap-2 text-sm">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">
                Ages {audience.demographics.ageRange.min}-{audience.demographics.ageRange.max}
              </span>
            </div>
          )}

          {audience.demographics.locations && audience.demographics.locations.length > 0 && (
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">{audience.demographics.locations.join(", ")}</span>
            </div>
          )}

          {audience.interests && audience.interests.length > 0 && (
            <div className="flex items-start gap-2 text-sm">
              <Heart className="mt-0.5 h-4 w-4 text-muted-foreground" />
              <div className="flex flex-wrap gap-1">
                {audience.interests.slice(0, 3).map((interest) => (
                  <Badge key={interest} variant="outline" className="text-xs">
                    {interest}
                  </Badge>
                ))}
                {audience.interests.length > 3 && (
                  <Badge variant="outline" className="text-xs">
                    +{audience.interests.length - 3}
                  </Badge>
                )}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
