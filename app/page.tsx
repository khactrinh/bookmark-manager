'use client';
import { useEffect, useState } from 'react';

type Category = {
    _id: string;
    name: string;
};

type Bookmark = {
    _id: string;
    title: string;
    url: string;
    description?: string;
    categoryId?: Category;
};

export default function Home() {
    const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
    // useEffect(() => {
    //     fetch('/api/bookmarks')
    //         .then((res) => res.json())
    //         .then(setBookmarks);
    //     console.log('bookmarks:', bookmarks);
    // }, []);

    useEffect(() => {
        fetch('/api/bookmarks')
            .then((res) => res.json())
            .then((data) => setBookmarks(data));
    }, []);

    return (
        <main className='p-6'>
            <h1 className='text-2xl font-bold mb-4'>📌 My Bookmarks</h1>
            <ul className='space-y-2'>
                {bookmarks.map((b) => (
                    <li key={b._id} className='border p-3 rounded'>
                        <a
                            href={b.url}
                            target='_blank'
                            className='text-blue-600 font-semibold'
                        >
                            {b.title}
                        </a>
                        <p className='text-sm text-gray-500'>{b.description}</p>
                        <span className='text-xs bg-gray-200 px-2 py-1 rounded'>
                            {b.categoryId?.name}
                        </span>
                    </li>
                ))}
            </ul>
        </main>
    );
}
