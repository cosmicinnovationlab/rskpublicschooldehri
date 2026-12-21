import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/app/lib/mongodb';
import { isAdminAuthenticated } from '@/app/lib/adminAuth';

export async function GET(req: NextRequest) {
  try {
    const db = await getDb();
    if (!db) return NextResponse.json({ content: {} });

    const key = req.nextUrl.searchParams.get('key');
    const col = db.collection('site_content');

    if (key) {
      const doc = await col.findOne({ key });
      return NextResponse.json({ key, data: doc?.data ?? null });
    }

    const docs = await col.find({}).toArray();
    const content = Object.fromEntries(docs.map((d) => [d.key, d.data]));
    return NextResponse.json({ content });
  } catch (err) {
    console.error('CMS GET error:', err);
    return NextResponse.json({ content: {} });
  }
}

const ALLOWED_KEYS = new Set([
  'hero_slides',
  'photo_gallery',
  'video_gallery',
  'disclosure_docs',
  'notices',
  'page_images',
  'home_activities',
]);

export async function PUT(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { key, data } = await req.json();
    if (typeof key !== 'string' || !ALLOWED_KEYS.has(key)) {
      return NextResponse.json({ error: 'Invalid CMS key' }, { status: 400 });
    }

    const db = await getDb();
    if (!db) {
      return NextResponse.json({ error: 'MongoDB not configured in .env' }, { status: 500 });
    }

    await db.collection('site_content').updateOne(
      { key },
      { $set: { key, data, updatedAt: new Date() } },
      { upsert: true }
    );

    return NextResponse.json({ ok: true, key, data });
  } catch (err) {
    console.error('CMS PUT error:', err);
    return NextResponse.json({ error: 'Failed to save' }, { status: 500 });
  }
}
