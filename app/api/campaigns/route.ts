import { NextResponse } from "next/server"
import { mockDb } from "@/lib/mock-data"
import type { Campaign } from "@/lib/types"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const businessId = searchParams.get("businessId")

  const campaigns = mockDb.campaigns.getAll(businessId || undefined)
  return NextResponse.json(campaigns)
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const newCampaign: Campaign = {
      id: crypto.randomUUID(),
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    mockDb.campaigns.create(newCampaign)

    return NextResponse.json(newCampaign, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create campaign" }, { status: 500 })
  }
}
