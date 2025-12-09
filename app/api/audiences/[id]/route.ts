import { NextResponse } from "next/server"
import { mockDb } from "@/lib/mock-data"

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const audience = mockDb.audiences.getById(id)

  if (!audience) {
    return NextResponse.json({ error: "Audience not found" }, { status: 404 })
  }

  return NextResponse.json(audience)
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await request.json()

    const updated = mockDb.audiences.update(id, {
      ...body,
      updatedAt: new Date().toISOString(),
    })

    if (!updated) {
      return NextResponse.json({ error: "Audience not found" }, { status: 404 })
    }

    return NextResponse.json(updated)
  } catch (error) {
    return NextResponse.json({ error: "Failed to update audience" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  mockDb.audiences.delete(id)
  return NextResponse.json({ success: true })
}
