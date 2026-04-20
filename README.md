# Room Finder ??

A React-based web application for finding and listing rental rooms, apartments, and PG accommodations. Built with Firebase for authentication and real-time database operations.

---

## ?? Problem Statement

**Problem:** Finding suitable rental rooms, apartments, or PG accommodations is challenging for students, working professionals, and migrants moving to new cities. Existing platforms are either too complex, expensive, or lack verified listings.

**Solution:** Room Finder provides a simple, user-friendly platform where users can:
- Browse available rooms with photos, pricing, and amenities
- Filter by location, price range, and room type
- Save favorite listings for later
- Post their own rooms for rent
- Chat with room owners directly

**Target Users:**
- Students looking for affordable accommodation
- Working professionals seeking rental rooms
- Room owners wanting to list their properties

---

## ? Features

### Core Features
- ?? **User Authentication** - Sign up, login, and logout with Firebase Auth
- ?? **Room Listings** - Browse, search, and filter rental rooms
- ? **Favorites** - Save and manage favorite listings
- ?? **Post Rooms** - List rooms for rent with details and images
- ?? **Real-time Chat** - Direct messaging between users and room owners
- ?? **Protected Routes** - Secure access to authenticated features

### Technical Features
- React Router for navigation
- Context API for global state management
- Firebase Firestore for real-time data
- Responsive design with Tailwind CSS
- Optimized with useMemo and useCallback

---

## ?? Tech Stack

| Category | Technology |
|----------|------------|
| Frontend | React 19, Vite |
| Styling | Tailwind CSS |
| Routing | React Router DOM v7 |
| Authentication | Firebase Auth |
| Database | Firebase Firestore |
| Animations | Framer Motion |
| Icons | React Icons |

---

## ?? Project Structure

\\\
src/
+-- components/       # Reusable UI components
¦   +-- ChatWindow.jsx
¦   +-- FavoritesList.jsx
¦   +-- Header.jsx
¦   +-- ProtectedRoute.jsx
¦   +-- RoomCard.jsx
¦   +-- RoomList.jsx
¦   +-- RoomModal.jsx
¦   +-- SafeImage.jsx
¦   +-- SidebarFilter.jsx
+-- context/          # Global state management
¦   +-- AuthContext.jsx
¦   +-- ChatContext.jsx
+-- data/             # Static data
¦   +-- rooms.js
+-- hooks/            # Custom React hooks
¦   +-- useRooms.js
+-- pages/            # Page components
¦   +-- HomePage.jsx
¦   +-- LoginPage.jsx
¦   +-- PostRoomPage.jsx
¦   +-- ProfilePage.jsx
¦   +-- RegisterPage.jsx
+-- services/         # Firebase and API services
¦   +-- authService.js
¦   +-- firebase.js
¦   +-- roomService.js
+-- utils/            # Utility functions
¦   +-- imageUtils.js
+-- App.jsx           # Main app component
+-- App.css           # App-specific styles
+-- index.css         # Global styles
+-- main.jsx          # App entry point
\\\

---

## ?? Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Firebase account

### Installation

1. **Clone the repository**
   \\\ash
   git clone <repository-url>
   cd room-finder
   \\\

2. **Install dependencies**
   \\\ash
   npm install
   \\\

3. **Configure Firebase**
   - Create a project at [Firebase Console](https://console.firebase.google.com/)
   - Enable **Authentication** (Email/Password)
   - Enable **Firestore Database**
   - Copy your Firebase config to \src/services/firebase.js\

4. **Start development server**
   \\\ash
   npm run dev
   \\\

5. **Build for production**
   \\\ash
   npm run build
   \\\

### Deployment

Deploy to Firebase Hosting:
\\\ash
npm run deploy
\\\

Or build and deploy:
\\\ash
npm run build:deploy
\\\

---

## ?? Usage Guide

### For Renters
1. Create an account or login
2. Browse available rooms on the home page
3. Use filters to narrow down options
4. Click on a room card to view details
5. Save favorites for later
6. Contact room owners via chat

### For Room Owners
1. Login to your account
2. Go to "Post Room" page
3. Fill in room details (title, description, price, amenities)
4. Add photos of the room
5. Submit to publish your listing

---

## ? Evaluation Checklist

| Criteria | Status |
|----------|--------|
| **Problem Statement** | ? Clear, real-world problem defined |
| **React Fundamentals** | ? Functional components, props, state, useEffect |
| **Advanced React** | ? useMemo, useCallback, React.lazy, Suspense |
| **Backend Integration** | ? Firebase Auth + Firestore CRUD |
| **Authentication** | ? Login, Signup, Protected Routes |
| **Core Features** | ? Room listings, favorites, chat, post rooms |
| **UI/UX** | ? Responsive, clean design, loading states |
| **Code Quality** | ? Proper folder structure, separation of concerns |
| **Routing** | ? React Router with protected routes |
| **State Management** | ? Context API (Auth + Chat) |
| **Clean Commits** | ? Organized by folder structure |

---

## ?? Commit History

Commits are organized by folder structure for clean history:
- Config files (package.json, vite.config.js, etc.)
- Public assets
- Components
- Context providers
- Data and hooks
- Pages
- Services
- Utils
- Main App files

---

## ?? Live Demo

[Add your live deployment URL here]

---

## ?? License

This project is for educational purposes.

---

## ?? Author

- **Name:** [Your Name]
- **Course:** Building Web Applications with React
- **Batch:** 2029
