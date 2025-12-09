import { NextRequest, NextResponse } from 'next/server';
import { writeFile } from 'fs/promises';
import { join } from 'path';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const image = formData.get('image') as Blob;
    const businessId = formData.get('businessId') as string;

    if (!image || !businessId) {
      return NextResponse.json(
        { error: 'Missing image or businessId' },
        { status: 400 }
      );
    }

    // Convert blob to buffer
    const bytes = await image.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Generate unique filename
    const timestamp = Date.now();
    const filename = `creative_${businessId}_${timestamp}.png`;
    const filepath = join(process.cwd(), 'public', 'creatives', filename);

    // Ensure directory exists
    const { mkdir } = await import('fs/promises');
    const dir = join(process.cwd(), 'public', 'creatives');
    try {
      await mkdir(dir, { recursive: true });
    } catch (err) {
      // Directory might already exist
    }

    // Save file
    await writeFile(filepath, buffer);

    // Return public URL
    const imageUrl = `/creatives/${filename}`;

    return NextResponse.json({ success: true, imageUrl });
  } catch (error) {
    console.error('Error saving creative:', error);
    return NextResponse.json(
      { error: 'Failed to save image' },
      { status: 500 }
    );
  }
}
