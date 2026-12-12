# EventBrite Clone (Monorepo)

# EventBrite Clone 🎟️

A full-stack-style Event Management Platform inspired by Eventbrite, featuring separate applications for Attendees, Organizers, and Administrators.

## 🚀 Live Demo

| Application | Live Website |
|---|---|
| 🎫 Attendee | [Visit Attendee App](https://eventbriteclone-attendee.onrender.com) |
| 🎤 Organizer | [Visit Organizer App](https://eventbriteclone-organizer.onrender.com/) |
| 🛡️ Admin | [Visit Admin App](https://eventbriteclone-admin.onrender.com/) |


A small EventBrite-like monorepo containing three Vite + React apps:

- `attendee` — attendee-facing app (Vite, React, TypeScript)
- `organizer` — organizer dashboard
- `admin` — admin dashboard

## Key Features

### 👤 For Users (Attendees)

- 🎫 Browse events (concerts, workshops, seminars, college fests, etc.)
- 📍 Find events near your location (like Pune, Mumbai, etc.)
- 💳 Book tickets online instantly
- 📱 Get digital tickets on your phone (no print needed)

### 🧑‍💼 For Event Organizers

- 📝 Create and manage events easily
- 🎟️ Sell tickets online
- 📊 Track attendance & sales
- 📢 Promote events via social media & email marketing

### 📌 Types of Events on Eventbrite

- 🎶 Music concerts & festivals
- 💼 Business seminars & networking events
- 🎓 Workshops & training sessions
- 🎉 College & cultural events
- 🧘 Fitness classes & yoga sessions

### 🌍 Why People Use Eventbrite

- Easy to use interface
- Secure online payments
- Helps reach a large audience
- Supports both free & paid events

## File structure

Below is a concise view of the repository layout and important files. Paths are workspace-relative.

- EventBrite-dev/
	- package.json (root convenience scripts)
	- .gitignore
	- README.md
	- admin/
		- package.json
		- index.html
		- vite.config.js
		- src/
			- main.tsx
			- App.tsx
			- components/
	- attendee/
		- package.json
		- vite.config.ts
		- src/
			- main.tsx
			- App.tsx
			- pages/
			- components/
	- organizer/
		- package.json
		- vite.config.ts
		- src/
			- main.tsx
			- App.tsx
			- pages/
			- components/


**Ports (development)**

- Attendee: 5173 (Vite default)
- Organizer: 5174
- Admin: 5175

**Repository layout**

- `attendee/` — attendee app source
- `organizer/` — organizer app source
- `admin/` — admin app source
- `package.json` — root scripts to run all apps

Overview

This repo is a monorepo with three independent frontend applications sharing conventions and a common workflow. Each app is a Vite + React project and can be run independently or together via the root script.



Quick Start (development)

1. Install dependencies for each subproject, from the repo root:

```bash
cd EventBrite-dev
npm run install:all
```

2. Install root dev deps (provides `concurrently` used by the root `dev` script):

```bash
npm install
```

3. Start all three development servers together:

```bash
npm run dev
```



Run an individual app (alternative)

```bash
# Attendee
npm run dev --prefix attendee

# Organizer
npm run dev --prefix organizer

# Admin
npm run dev --prefix admin
```

Build and preview

To build a single app:

```bash
npm run build --prefix attendee
npm run build --prefix organizer
npm run build --prefix admin
```

To preview a built app:

```bash
npm run preview --prefix attendee
```

Linting

```bash
npm run lint --prefix attendee
npm run lint --prefix organizer
npm run lint --prefix admin
```

Troubleshooting

- If `concurrently` is not found when running `npm run dev`, run `npm install` in the repo root to install root dev dependencies.
- If a port is already in use, change the port in the app's `vite.config` or stop the process using that port.

How it works (short)

Each app is a standard Vite React app. The root `package.json` exposes convenience scripts:

- `npm run install:all` — runs `npm install` inside each subproject
- `npm run dev` — uses `concurrently` to start all three dev servers




