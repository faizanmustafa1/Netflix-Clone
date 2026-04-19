# NETFLIX-CLONE (React)

A Netflix-style UI clone built with **React + Vite**. It uses **React Router** for navigation and fetches movie data from **TMDB**.

## Tech stack

- React
- Vite
- React Router DOM

## Getting started

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Lint:

```bash
npm run lint
```

## Pages / Routes

- `/` — Home
- `/login` — Login
- `/movies` — Movies
- `/tv-shows` — TV Shows
- `/new-popular` — New & Popular
- `/my-list` — My List
- `/browse-language` — Browse by Language
- `/player/:id` — Player page (opens trailer for selected title)

Notes:
- Some uppercase routes redirect to the lowercase versions (example: `/Movies` → `/movies`).

## Data source

This project fetches data from [TMDB](https://www.themoviedb.org/).

# React + Vite

