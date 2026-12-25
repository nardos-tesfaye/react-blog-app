# React Blog App

A responsive blog web application built with **React**, **Vite**, and **React Router**. It supports browsing posts, creating and persisting local drafts via `localStorage`, deleting local drafts, and automated deployment to GitHub Pages.

## Live Demo

- **Live Site:** https://nardos-tesfaye.github.io/react-blog-app/
- **Repository:** https://github.com/nardos-tesfaye/react-blog-app

## Features

- **Post Feed (`/`):** View blog posts with clean styling and responsive layout.
- **Create New Post (`/new`):** Add local draft posts saved automatically to `localStorage` so they persist across refreshes.
- **Post Detail & Delete:** Open individual posts and delete locally created drafts with the **Delete post** button (redirects back to `/`).
- **About Page (`/about`):** Dedicated page with app information.
- **404 Fallback:** Custom *404 — Page not found* page for unmatched routes with a button to return to posts.
- **Client-Side Routing on GitHub Pages:** Configured with `basename={import.meta.env.BASE_URL}` in `BrowserRouter` and a `404.html` fallback copy during build so routes work properly under the `/react-blog-app/` subpath.

## Tech Stack

- **Frontend:** React, JavaScript (ES6+), CSS
- **Build Tool:** Vite
- **Routing:** React Router (`BrowserRouter`)
- **State & Storage:** React Context (`PostsContext`) + `localStorage`
- **Deployment:** GitHub Actions & GitHub Pages

## Project Structure

```text
react-blog-app/
├── .github/
│   └── workflows/
│       └── deploy.yml        # GitHub Actions build & deploy workflow
├── src/
│   ├── context/
│   │   └── PostsContext.jsx  # Hybrid API / localStorage state management
│   ├── pages/
│   │   └── PostDetailPage.jsx# Post detail view with local draft delete button
│   ├── index.css             # App theme and styles
│   ├── App.jsx               # Routes and layout
│   └── main.jsx              # Entry point with BrowserRouter basename
├── vite.config.js            # Vite config with base: "/react-blog-app/"
└── package.json
