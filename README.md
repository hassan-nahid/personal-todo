
# Note Taking App

A personal note-taking web application built with Next.js App Router, NextAuth.js (credentials provider), MongoDB (Mongoose), and Tailwind CSS. The app supports user authentication, CRUD for notes, tagging, searching, and a basic rich-text editor based on contentEditable. It uses a lightweight shadcn-style component system for the UI.


## Live Link

Live demo: [https://personal-todo-ecru.vercel.app/](https://personal-todo-ecru.vercel.app/)

Visit the link above to see the deployed application. If you deploy to a different host, replace this URL with your project's production URL.

## Features

- User registration and login (NextAuth Credentials provider)
- Create, edit, view, and delete notes
- Rich-text editing (contentEditable) with bold/italic/heading/list commands
- Tags on notes and tag-based filtering
- Search notes by title or content
- Responsive UI with a sidebar and note list
- API endpoints secured by session and ownership checks

## Repo structure

Important files and folders:

- `app/` - Next.js App Router pages and API routes
	- `app/(dashboard)/` - Auth-protected dashboard routes (notes list, create, edit, view)
	- `app/api/notes/` - Notes CRUD API
	- `app/api/tags/` - Tags endpoint
	- `app/api/auth/` - NextAuth and registration endpoints
- `components/` - Reusable UI and client components (NoteEditor, NotesListClient, NoteCard, ConfirmDialog, etc.)
- `models/` - Mongoose models (`User.ts`, `Note.ts`)
- `lib/auth.ts` - NextAuth options and credentials provider configuration
- `components/ui/` - UI primitives (buttons, inputs, sidebar, etc.)

## Environment

Create a `.env.local` file in the project root with the following variables:

```
MONGODB_URI=your_mongodb_connection_string
NEXTAUTH_SECRET=your_nextauth_secret_here
NEXTAUTH_URL=http://localhost:3000
```

- `MONGODB_URI`: MongoDB connection string
- `NEXTAUTH_SECRET`: A secure random string used by NextAuth
- `NEXTAUTH_URL`: The base URL for your app (adjust for production)

## Install & run (development)

Make sure you have Node 18+ installed. From the project root:

```bash
# install deps
npm install

# run the dev server
npm run dev
```

Open http://localhost:3000 in your browser.

## Scripts

- `npm run dev` - Start Next.js dev server
- `npm run build` - Build for production
- `npm run start` - Start production server after build
- `npx tsc --noEmit` - Run TypeScript checks
- `npx eslint . --ext .ts,.tsx` - Run ESLint

## API reference

- `POST /api/auth/register` - Register a new user. Body: `{ name, email, password }`.
- `POST /api/auth/[...nextauth]` - NextAuth endpoint for login (credentials provider).
- `GET /api/notes` - Get notes for the authenticated user. Query params: `q` (search), `tag` (filter), `sort`.
- `POST /api/notes` - Create a note. Body: `{ title, content, tags: string[] }`.
- `GET /api/notes/:id` - Get a single note by id (ownership enforced).
- `PUT /api/notes/:id` - Update a note (ownership enforced). Body: `{ title, content, tags: string[] }`.
- `DELETE /api/notes/:id` - Delete a note (ownership enforced).
- `GET /api/tags` - Get distinct tags for the authenticated user.

All API endpoints require an authenticated session (except registration). The server sanitizes `content` on create/update using `sanitize-html`.

## Development notes & known issues

- Editor: Uses a lightweight `contentEditable` editor in `components/NoteEditor.tsx`. It supports basic formatting, but for production-grade editing (collaboration, history, advanced formatting) consider integrating a full editor like TipTap or React-Quill.
- Hydration warnings: If you see hydration attribute mismatches like `cz-shortcut-listen` on `<body>`, this is commonly caused by browser extensions. Test in incognito with extensions disabled.
- Linting/typechecks: Run `npx tsc --noEmit` and `npx eslint . --ext .ts,.tsx` to catch issues. There are a few lint rules to finish (e.g., avoid synchronous setState in effects, ensure no impure render functions).

## Tests

No automated tests are included yet. Recommended quick checks:

- Register a user, sign in, create/edit/delete notes with tags, and test search/filtering.
- Verify ownership checks by attempting to access another user's notes (should be forbidden).

## Next improvements

- Replace `contentEditable` editor with TipTap or React-Quill for stability and advanced features.
- Add unit and end-to-end tests (Jest + Playwright / Cypress).
- Add email verification and stronger auth hardening for production.
- Add CI pipeline to run `tsc` and `eslint` on PRs.

## Contributing

Open an issue or PR with a clear description of the change. Follow the existing code style and run `npx tsc --noEmit` and `npx eslint` before submitting.

---

If you'd like, I can also:
- Run `npx tsc --noEmit` and fix any errors now.
- Integrate TipTap into `components/NoteEditor.tsx` and wire migrations for stored HTML.
- Add minimal unit tests to check API ownership logic.

Tell me which of those you'd like me to do next.

