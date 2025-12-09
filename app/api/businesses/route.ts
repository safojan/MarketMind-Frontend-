import { NextResponse } from "next/server"
import { mockDb } from "@/lib/mock-data"
import type { Business } from "@/lib/types"

export async function GET() {
  const businesses = mockDb.businesses.getAll()
  return NextResponse.json(businesses)
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const newBusiness: Business = {
      id: crypto.randomUUID(),
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    mockDb.businesses.create(newBusiness)

    return NextResponse.json(newBusiness, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create business" }, { status: 500 })
  }
}
