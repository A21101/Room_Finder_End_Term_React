import React, { createContext, useContext, useState, useEffect } from "react";
import { auth, db } from "../services/firebase";
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  signInWithPopup, 
  GoogleAuthProvider 
} from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";

const AuthContext = createContext();

const isMissingFirestoreDatabaseError = (err) => {
  const message = String(err?.message || "");
  return (
    message.includes("Database '(default)' not found") ||
    message.includes("Firestore") && message.includes("not found")
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [firestoreEnabled, setFirestoreEnabled] = useState(true);

  // Sign up
  const signup = async (email, password, displayName) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Create user document in Firestore
    if (firestoreEnabled && db) {
      try {
        await setDoc(doc(db, "users", user.uid), {
          uid: user.uid,
          displayName,
          email,
          photoURL: null,
          savedRooms: [],
          createdAt: serverTimestamp(),
        });
      } catch (err) {
        if (isMissingFirestoreDatabaseError(err)) {
          console.warn(
            "Firestore is not enabled for this Firebase project. " +
              "Create the Firestore database in Firebase Console → Firestore Database."
          );
          setFirestoreEnabled(false);
        } else {
          throw err;
        }
      }
    }
    
    return user;
  };

  // Login
  const login = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  // Google Login
  const loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    const user = result.user;

    // Check if user doc exists, if not create it
    if (firestoreEnabled && db) {
      try {
        const userRef = doc(db, "users", user.uid);
        const userSnap = await getDoc(userRef);

        if (!userSnap.exists()) {
          await setDoc(userRef, {
            uid: user.uid,
            displayName: user.displayName,
            email: user.email,
            photoURL: user.photoURL,
            savedRooms: [],
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        if (isMissingFirestoreDatabaseError(err)) {
          console.warn(
            "Firestore is not enabled for this Firebase project. " +
              "Create the Firestore database in Firebase Console → Firestore Database."
          );
          setFirestoreEnabled(false);
        } else {
          throw err;
        }
      }
    }
    
    return user;
  };

  // Logout
  const logout = () => {
    return signOut(auth);
  };

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user && db && firestoreEnabled) {
        try {
          const userRef = doc(db, "users", user.uid);
          const userSnap = await getDoc(userRef);
          if (userSnap.exists()) {
            setUserData(userSnap.data());
          } else {
            setUserData(null);
          }
        } catch (err) {
          if (isMissingFirestoreDatabaseError(err)) {
            console.warn(
              "Firestore is not enabled for this Firebase project. " +
                "Create the Firestore database in Firebase Console → Firestore Database."
            );
            setFirestoreEnabled(false);
            setUserData(null);
          } else {
            throw err;
          }
        }
      } else {
        setUserData(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    userData,
    signup,
    login,
    loginWithGoogle,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
