"use client"

import { use, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { audienceApi } from "@/lib/api-client"
import { ArrowLeft, Loader2, X } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const INTERESTS = [
  "Technology",
  "Fashion",
  "Sports",
  "Travel",
  "Food & Dining",
  "Health & Fitness",
  "Entertainment",
  "Business",
  "Education",
  "Home & Garden",
  "Automotive",
  "Finance",
  "Gaming",
  "Music",
  "Art & Design",
]

const BEHAVIORS = [
  "Online Shoppers",
  "Frequent Travelers",
  "Early Adopters",
  "Mobile Users",
  "Social Media Active",
  "Content Creators",
  "Business Decision Makers",
  "Parents",
  "Students",
  "Homeowners",
]

export default function NewAudiencePage({ params }: { params: Promise<{ id: string }> }) {
  const { id: businessId } = use(params)
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    ageMin: "",
    ageMax: "",
    gender: [] as string[],
    locations: "",
    interests: [] as string[],
    behaviors: [] as string[],
    estimatedSize: "",
  })

  const handleSubmit = async () => {
    setLoading(true)
    try {
      const response = await audienceApi.create({
        businessId,
        name: formData.name,
        description: formData.description,
        demographics: {
          ageRange:
            formData.ageMin && formData.ageMax
              ? {
                  min: Number.parseInt(formData.ageMin),
                  max: Number.parseInt(formData.ageMax),
                }
              : undefined,
          gender: formData.gender.length > 0 ? formData.gender : undefined,
          locations: formData.locations ? formData.locations.split(",").map((l) => l.trim()) : undefined,
        },
        interests: formData.interests.length > 0 ? formData.interests : undefined,
        behaviors: formData.behaviors.length > 0 ? formData.behaviors : undefined,
        size: formData.estimatedSize ? Number.parseInt(formData.estimatedSize) : undefined,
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
        description: "Audience created successfully",
      })

      router.push(`/business/${businessId}?tab=audiences`)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create audience",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const toggleGender = (gender: string) => {
    setFormData((prev) => ({
      ...prev,
      gender: prev.gender.includes(gender) ? prev.gender.filter((g) => g !== gender) : [...prev.gender, gender],
    }))
  }

  const toggleInterest = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }))
  }

  const toggleBehavior = (behavior: string) => {
    setFormData((prev) => ({
      ...prev,
      behaviors: prev.behaviors.includes(behavior)
        ? prev.behaviors.filter((b) => b !== behavior)
        : [...prev.behaviors, behavior],
    }))
  }

  const canProceedStep1 = formData.name && formData.description
  const canProceedStep2 = formData.ageMin && formData.ageMax && formData.locations

  return (
    <div className="container max-w-4xl py-8">
      <Button variant="ghost" onClick={() => router.push(`/business/${businessId}`)} className="mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Business
      </Button>

      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight">Create New Audience</h1>
        <p className="mt-2 text-muted-foreground">Define a target audience segment for your campaigns</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className={`h-2 flex-1 rounded-full ${step >= 1 ? "bg-primary" : "bg-muted"}`} />
            <div className={`h-2 flex-1 rounded-full ${step >= 2 ? "bg-primary" : "bg-muted"}`} />
            <div className={`h-2 flex-1 rounded-full ${step >= 3 ? "bg-primary" : "bg-muted"}`} />
          </div>
          <CardTitle className="mt-4">
            {step === 1 && "Audience Basics"}
            {step === 2 && "Demographics"}
            {step === 3 && "Interests & Behaviors"}
          </CardTitle>
          <CardDescription>
            {step === 1 && "Name and describe your target audience"}
            {step === 2 && "Define demographic characteristics"}
            {step === 3 && "Select interests and behavioral traits"}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Step 1: Basics */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Audience Name *</Label>
                <Input
                  id="name"
                  placeholder="Young Professionals in Tech"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Describe this audience segment..."
                  rows={6}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="estimatedSize">Estimated Audience Size (optional)</Label>
                <Input
                  id="estimatedSize"
                  type="number"
                  placeholder="50000"
                  value={formData.estimatedSize}
                  onChange={(e) => setFormData({ ...formData, estimatedSize: e.target.value })}
                />
                <p className="text-sm text-muted-foreground">Approximate number of people in this segment</p>
              </div>
            </div>
          )}

          {/* Step 2: Demographics */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="ageMin">Minimum Age *</Label>
                  <Input
                    id="ageMin"
                    type="number"
                    placeholder="18"
                    value={formData.ageMin}
                    onChange={(e) => setFormData({ ...formData, ageMin: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="ageMax">Maximum Age *</Label>
                  <Input
                    id="ageMax"
                    type="number"
                    placeholder="65"
                    value={formData.ageMax}
                    onChange={(e) => setFormData({ ...formData, ageMax: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Gender</Label>
                <div className="flex gap-3">
                  {["Male", "Female", "All"].map((gender) => (
                    <Button
                      key={gender}
                      type="button"
                      variant={formData.gender.includes(gender) ? "default" : "outline"}
                      onClick={() => toggleGender(gender)}
                    >
                      {gender}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="locations">Locations *</Label>
                <Input
                  id="locations"
                  placeholder="United States, Canada, United Kingdom"
                  value={formData.locations}
                  onChange={(e) => setFormData({ ...formData, locations: e.target.value })}
                />
                <p className="text-sm text-muted-foreground">Comma-separated list of countries or regions</p>
              </div>
            </div>
          )}

          {/* Step 3: Interests & Behaviors */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <Label>Interests</Label>
                <p className="text-sm text-muted-foreground">Select relevant interests</p>
                <div className="grid gap-2 md:grid-cols-3">
                  {INTERESTS.map((interest) => (
                    <Button
                      key={interest}
                      type="button"
                      variant={formData.interests.includes(interest) ? "default" : "outline"}
                      className="justify-start"
                      size="sm"
                      onClick={() => toggleInterest(interest)}
                    >
                      {interest}
                    </Button>
                  ))}
                </div>
                {formData.interests.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {formData.interests.map((interest) => (
                      <Badge key={interest} variant="secondary" className="gap-1">
                        {interest}
                        <X className="h-3 w-3 cursor-pointer" onClick={() => toggleInterest(interest)} />
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label>Behaviors</Label>
                <p className="text-sm text-muted-foreground">Select behavioral characteristics</p>
                <div className="grid gap-2 md:grid-cols-2">
                  {BEHAVIORS.map((behavior) => (
                    <Button
                      key={behavior}
                      type="button"
                      variant={formData.behaviors.includes(behavior) ? "default" : "outline"}
                      className="justify-start"
                      size="sm"
                      onClick={() => toggleBehavior(behavior)}
                    >
                      {behavior}
                    </Button>
                  ))}
                </div>
                {formData.behaviors.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {formData.behaviors.map((behavior) => (
                      <Badge key={behavior} variant="secondary" className="gap-1">
                        {behavior}
                        <X className="h-3 w-3 cursor-pointer" onClick={() => toggleBehavior(behavior)} />
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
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
              <Button onClick={handleSubmit} disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Create Audience
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
