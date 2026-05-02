# Blog App

A blog platform built with Next.js (App Router) and TypeScript. Includes authentication (token in cookies), protected routes, and CRUD UI for posts using JSONPlaceholder.

## Getting Started

Run the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Authentication

- Login and register are mock flows validated against JSONPlaceholder users.
- On successful login, a token is stored in cookies and the app redirects to the dashboard.
- You can log in using a JSONPlaceholder username or email. For convenience, use any of the following emails:

```
Shanna@melissa.tv
Sincere@april.biz
Nathan@yesenia.net
```

## Posts

- Lists posts on the dashboard with search and pagination.
- Supports create, edit, and delete actions (JSONPlaceholder write operations are non-persistent; the UI updates optimistically).

## Tech Stack

- Next.js, TypeScript, TailwindCSS
- Redux Toolkit, RTK Query, React Hook Form
- JSONPlaceholder API for mock data
