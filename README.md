# 📝 Medium Blogging Platform

A **full-stack, serverless blogging platform** inspired by Medium — built with modern technologies like **React**, **TypeScript**, **Cloudflare Workers**, **PostgreSQL**, **Prisma**, and **Tiptap**. Designed for scalability, security, and rich content editing.

## 🚀 Features

- ⚡ **Serverless Backend** using Cloudflare Workers for low-latency performance
- 🔐 **JWT-based Authentication** with secure login and protected routes
- 🧠 **Prisma ORM + PostgreSQL** with optimized pooling and type-safe queries
- ✍️ **Tiptap Rich Text Editor** for markdown-style writing experience
- 🧑‍💻 **TypeScript Across Stack** for type safety and better DX
- 🌀 **Shared Common Package** for unified Zod-based schemas/types across frontend and backend
- 💨 **Tailwind CSS** for sleek, responsive UI

---

## 📦 Tech Stack

| Frontend | Backend | Database | Auth | Infra |
|----------|---------|----------|------|--------|
| React.js, TypeScript, Tailwind CSS | Cloudflare Workers (serverless), REST API | PostgreSQL + Prisma | JWT | Cloudflare, GitHub |

---

## 🧭 Project Structure

```bash
medium-blogging/
├── frontend/           # React + TypeScript + Tailwind app
├── backend/            # Cloudflare Workers + RESTful APIs
├── common/             # Shared types and schemas as an npm package
└── README.md
```

---


### 🧩 About `common/` Package

The `common` directory is an internal npm package used by both the frontend and backend. It contains shared **Zod schemas** and **TypeScript types** to enforce consistency between API request/response validation across the full stack.

Example:
```
export const blogDataPOST = z.object({
  title: z.string().min(4),
  content: z.string().min(10),
});
export type BlogDataPOST = z.infer<typeof blogDataPOST>;
```
---

## 🔧 Setup Instructions
1. Clone the repository
```
git clone https://github.com/tavishbatra6/MediumBlogging.git
cd MediumBlogging
```

2. Setup the Backend (Cloudflare Workers)
 -- Install wrangler:

```
npm install -g wrangler
```

Configure environment and deploy:

```
cd backend
wrangler publish
```
🔐 Store secrets like DB URLs and JWT secrets using wrangler secret put <KEY_NAME>

3. Setup the Frontend
```
cd frontend
npm install
npm run dev
```
---

## 🛠️ Prisma & PostgreSQL Setup
Create a .env file in backend/ with your database URL:

```
DATABASE_URL=postgresql://<user>:<password>@<host>:<port>/<db>
```

Run Prisma migrations:

```
npx prisma migrate dev
```
