# Quick Start Guide

## 🚀 Getting Started

1. **Install Dependencies**
   ```bash
   cd static-frontend
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`

3. **Build for Production**
   ```bash
   npm run build
   ```

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## 📁 Project Structure

```
static-frontend/
├── src/
│   ├── components/      # UI components (Navbar, EstateCard, etc.)
│   ├── pages/           # Page components (Home, Login, Profile, etc.)
│   ├── mock/            # Mock data files
│   ├── layouts/         # Layout components
│   ├── router/          # React Router setup
│   ├── contexts/        # React contexts
│   ├── App.jsx          # Main app component
│   └── main.jsx         # Entry point
├── public/              # Static assets
├── package.json
├── vite.config.js
└── vercel.json          # Vercel deployment config
```

## 🎯 Key Features

- **No Backend Required**: All data comes from `/src/mock`
- **No Authentication**: All pages are publicly accessible
- **Mock User**: Always logged in as `mockCurrentUser` (from `mock/users.js`)
- **Fully Navigable**: All routes work without API calls
- **Vercel Ready**: Configured for easy deployment

## 🔧 Customization

### Adding Mock Data

Edit files in `/src/mock`:
- `users.js` - User data
- `apartments.js` - Apartment listings
- `bookings.js` - Booking requests
- `statistics.js` - Dashboard stats

### Adding Pages

1. Create page in `/src/pages/`
2. Add route in `/src/router/index.jsx`
3. Update Navbar if needed

## 📝 Notes

- Forms are UI-only (no submission logic)
- Login/Register redirect to dashboard
- All data is static
- Perfect for Figma conversion
