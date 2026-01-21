import { connectDB } from '@/lib/mongodb';
import Bookmark from '@/models/Bookmark';
import { NextResponse } from 'next/server';

export async function GET() {
    await connectDB();
    const bookmarks = await Bookmark.find().populate('categoryId');

    console.log('BOOKMARKS:', bookmarks);

    return NextResponse.json(bookmarks);
}

export async function POST(req: Request) {
    await connectDB();
    const body = await req.json();
    const bookmark = await Bookmark.create(body);
    return NextResponse.json(bookmark);
}
