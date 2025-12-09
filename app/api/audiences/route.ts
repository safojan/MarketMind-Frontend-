import { NextResponse } from "next/server"
import { mockDb } from "@/lib/mock-data"
import type { Audience } from "@/lib/types"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const businessId = searchParams.get("businessId")

  const audiences = mockDb.audiences.getAll(businessId || undefined)
  return NextResponse.json(audiences)
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const newAudience: Audience = {
      id: crypto.randomUUID(),
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    mockDb.audiences.create(newAudience)

    return NextResponse.json(newAudience, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create audience" }, { status: 500 })
  }
}
