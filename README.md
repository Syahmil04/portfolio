# Syafiq — Portfolio

Personal portfolio built with Next.js 16, React 19, TypeScript and Tailwind CSS v4.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Edit content

Everything (bio, projects, skills, awards, links) is in `data/profile.ts`.

- **Photo:** save as `public/profile.jpg`, then set `photo: "/profile.jpg"`
- **Project screenshots:** save in `public/projects/` (e.g. `floatiq.jpg`), then add `image: "/projects/floatiq.jpg"` to that project
- **Links:** add `demo` / `repo` to a project, and your `github` URL to `profile`
- **Resume:** replace `public/resume.pdf`

## Deploy (free)

1. Push this folder to a GitHub repo
2. Go to vercel.com → Add New Project → import the repo → Deploy
