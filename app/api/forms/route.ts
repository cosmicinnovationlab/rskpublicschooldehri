import { NextRequest, NextResponse } from 'next/server';
import { ObjectId } from 'mongodb';
import { getDb } from '@/app/lib/mongodb';
import { isAdminAuthenticated } from '@/app/lib/adminAuth';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const clean = (v: unknown, max = 500) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

    const doc = {
      source: clean(body.source, 50) || 'website',
      name: clean(body.name || body.studentName, 150),
      parentName: clean(body.parentName, 150),
      className: clean(body.className, 50),
      phone: clean(body.phone || body.contact, 30),
      email: clean(body.email, 150),
      subject: clean(body.subject, 200),
      message: clean(body.message, 2000),
      createdAt: new Date(),
    };

    if (!doc.name && !doc.phone && !doc.email) {
      return NextResponse.json({ error: 'Name, phone, or email is required' }, { status: 400 });
    }

    const db = await getDb();
    if (!db) {
      return NextResponse.json({ error: 'Database not configured' }, { status: 500 });
    }

    const result = await db.collection('form_submissions').insertOne(doc);
    return NextResponse.json({ ok: true, id: result.insertedId });
  } catch (err) {
    console.error('Form POST error:', err);
    return NextResponse.json({ error: 'Failed to save submission' }, { status: 500 });
  }
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const db = await getDb();
    if (!db) return NextResponse.json({ submissions: [] });

    const submissions = await db
      .collection('form_submissions')
      .find({})
      .sort({ createdAt: -1 })
      .limit(200)
      .toArray();

    return NextResponse.json({ submissions });
  } catch (err) {
    console.error('Forms GET error:', err);
    return NextResponse.json({ submissions: [] });
  }
}

export async function DELETE(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const id = req.nextUrl.searchParams.get('id');
    if (!id || !ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid or missing id' }, { status: 400 });
    }

    const db = await getDb();
    if (!db) return NextResponse.json({ error: 'DB not configured' }, { status: 500 });

    await db.collection('form_submissions').deleteOne({ _id: new ObjectId(id) });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Forms DELETE error:', err);
    return NextResponse.json({ error: 'Failed to delete' }, { status: 500 });
  }
}
