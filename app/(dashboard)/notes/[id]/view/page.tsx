import React from "react";
import Link from 'next/link'
import mongoose from "mongoose";
import Note from "../../../../../models/Note";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default async function NoteViewPage({ params }: any) {
  // MongoDB connect (ensure MONGODB_URI is set in .env)
  await mongoose.connect(process.env.MONGODB_URI || "");

  type NoteResult = {
    title?: string;
    content?: string;
    tags?: string[];
    updatedAt?: string;
  };

  // Fetch note by ID
  const note = (await Note.findById(params.id).lean()) as NoteResult | null;

  if (!note) {
    return (
      <div className="p-10 text-center text-gray-500 text-lg">
        🚫 Note not found or may have been deleted.
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="mb-4">
        <Link href="/notes" className="text-sm text-blue-600 hover:underline">← Back to notes</Link>
      </div>
      {/* Title */}
      <h1 className="text-4xl font-bold mb-2 text-gray-900">
        {note.title || "Untitled Note"}
      </h1>

      {/* Updated Time */}
      <div className="text-sm text-gray-500 mb-8">
        Last updated:{" "}
        {note.updatedAt
          ? new Date(note.updatedAt).toLocaleString()
          : "Unknown"}
      </div>

      {/* Note Content */}
      <div
        className="
          prose 
          prose-lg 
          max-w-none 
          prose-headings:font-semibold 
          prose-headings:text-gray-900 
          prose-p:text-gray-800 
          prose-strong:text-gray-900 
          prose-em:text-gray-700 
          prose-li:marker:text-gray-500 
          prose-blockquote:border-l-4 
          prose-blockquote:border-gray-300 
          prose-blockquote:pl-4 
          prose-blockquote:text-gray-600 
          prose-code:text-blue-600 
          prose-a:text-blue-600 
          hover:prose-a:text-blue-700 
          prose-img:rounded-xl 
          prose-img:shadow-sm
        "
        dangerouslySetInnerHTML={{
          __html: note.content || "<p>No content available</p>",
        }}
      />

      {/* Tags */}
      {note.tags && note.tags.length > 0 && (
        <div className="mt-8 flex flex-wrap gap-3">
          {note.tags.map((tag: string) => (
            <span
              key={tag}
              className="px-3 py-1 bg-gray-100 text-sm text-gray-600 rounded-full hover:bg-gray-200 transition"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
