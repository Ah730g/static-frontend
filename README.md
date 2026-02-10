# Static Frontend - UI/UX Documentation Project

This is a static React website that visually matches the full-stack project but without any backend, authentication, or API calls. It's designed for UI/UX documentation and Figma conversion.

## Features

- ✅ Fully navigable without login
- ✅ Uses mock/static data
- ✅ Ready for Vercel deployment
- ✅ Perfect for Web-to-Figma conversion
- ✅ Matches original UI/UX exactly

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Deployment

This project is ready to deploy to Vercel:

1. Push to GitHub
2. Import to Vercel
3. Deploy (no environment variables needed)

## Project Structure

```
/src
 ├── components/     # Reusable UI components
 ├── pages/          # Page components
 ├── mock/           # Mock data (users, apartments, bookings, statistics)
 ├── layouts/        # Layout components
 ├── router/         # React Router configuration
 ├── contexts/       # React contexts (Language, DarkMode, User)
 └── assets/         # Static assets
```

## Mock Data

All data comes from `/src/mock`:
- `users.js` - Mock user data
- `apartments.js` - Mock apartment listings
- `bookings.js` - Mock booking requests
- `statistics.js` - Mock dashboard statistics

## Notes

- No authentication required - all pages are publicly accessible
- Forms are UI-only and redirect using React Router
- All data is static and comes from mock files
- No API calls, axios, or fetch requests
