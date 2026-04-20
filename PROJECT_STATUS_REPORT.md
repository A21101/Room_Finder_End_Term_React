## Room Finder — Project Status Report (Apr 20, 2026)

### Current status (what’s implemented)

- **Frontend**: Vite + React + React Router UI pages for **Register / Login**.
- **Firebase client**: initialized in `src/services/firebase.js` using Vite env vars (`import.meta.env.VITE_*`).
- **Authentication**:
  - Email/password signup via `createUserWithEmailAndPassword`.
  - Google sign-in via `signInWithPopup`.
  - Auth state stored in `src/context/AuthContext.jsx`.
- **Firestore**:
  - On signup and first Google login, the app writes a user profile document to `users/{uid}` with `createdAt: serverTimestamp()`.
- **Hosting**:
  - `firebase.json` is configured to serve `dist` with SPA rewrites to `index.html`.

### What was changed to address the error

The error you saw:

- **`Firebase: Error (auth/api-key-not-valid.-please-pass-a-valid-api-key.)`**

Code improvements added:

- **Fail-fast env validation**: `src/services/firebase.js` now trims and validates required `VITE_FIREBASE_*` variables and throws a clear error if any are missing/empty (common after build/deploy).
- **More helpful UI error message**: `RegisterPage.jsx` and `LoginPage.jsx` now show a targeted message when this specific API-key error happens.

### What must be enabled / configured in Firebase (required)

#### 1) Firebase Authentication

In **Firebase Console → Authentication → Sign-in method**, enable:

- **Email/Password**
- **Google**

Also check **Authentication → Settings → Authorized domains**:

- Add your deployed domain (Firebase Hosting domain or custom domain).
- `localhost` should be present for local dev.

#### 2) API key restrictions (most common cause of “api-key-not-valid”)

If your Web API key is **restricted**, Firebase Auth calls can fail with “api-key-not-valid”.

In **Google Cloud Console → APIs & Services → Credentials → (your API key)**:

- **API restrictions**:
  - Either set to **“Don’t restrict key”**, or
  - Allow the APIs needed by Firebase Auth (commonly **Identity Toolkit API**).
- **Application restrictions**:
  - If you restrict by HTTP referrers, ensure your exact domains are allowed (including the Firebase Hosting domain).

#### 3) Firestore database

Because the app writes to `users/{uid}`, you must:

- Create Firestore in **Firebase Console → Firestore Database** (if not created yet).
- If you see **“Database '(default)' not found”** in the browser console, it specifically means **Firestore hasn’t been created for this project yet**.
- Configure **Security Rules** so authenticated users can create/read their own profile doc.
  - Minimum requirement: allow authenticated create/update/read for `users/{request.auth.uid}`.

#### 4) Storage (only if you use uploads)

The app initializes Storage (`getStorage(app)`). If you plan to upload room images:

- Enable **Firebase Storage** in the console.
- Ensure `VITE_FIREBASE_STORAGE_BUCKET` matches your project bucket (often `your-project-id.appspot.com`).

### Environment variables (required for the frontend build)

Your Firebase client config is read from:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

Important:

- In Vite, **only variables prefixed with `VITE_` are exposed to the browser**.
- When deploying, these values must be present **at build time** (they get baked into the `dist` output).

### How to verify it’s fixed

- Refresh the app and open the browser console:
  - If an env var is missing, you should now see a clear error like **“Missing Firebase environment variable: …”**
- Try to register a new user:
  - If you still see “API key invalid”, it is almost always an **API key restriction** or **wrong Web API key** for the project.

