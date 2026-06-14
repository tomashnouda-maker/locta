import { createContext, useContext, useState, useEffect } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  signInWithPopup,
  updateProfile,
} from "firebase/auth";
import { ref, set, get } from "firebase/database";
import { auth, db, googleProvider, facebookProvider } from "../firebase";

const AuthContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userProfile, setUserProfile] = useState(null);

  async function signup(email, password, displayName, phone) {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(result.user, { displayName });
    await set(ref(db, `users/${result.user.uid}`), {
      displayName,
      email,
      phone: phone || "",
      photoURL: "",
      createdAt: Date.now(),
      location: "",
    });
    return result;
  }

  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  function logout() {
    return signOut(auth);
  }

  async function loginWithGoogle() {
    const result = await signInWithPopup(auth, googleProvider);
    const userRef = ref(db, `users/${result.user.uid}`);
    const snapshot = await get(userRef);
    if (!snapshot.exists()) {
      await set(userRef, {
        displayName: result.user.displayName || "",
        email: result.user.email || "",
        phone: result.user.phoneNumber || "",
        photoURL: result.user.photoURL || "",
        createdAt: Date.now(),
        location: "",
      });
    }
    return result;
  }

  async function loginWithFacebook() {
    const result = await signInWithPopup(auth, facebookProvider);
    const userRef = ref(db, `users/${result.user.uid}`);
    const snapshot = await get(userRef);
    if (!snapshot.exists()) {
      await set(userRef, {
        displayName: result.user.displayName || "",
        email: result.user.email || "",
        phone: result.user.phoneNumber || "",
        photoURL: result.user.photoURL || "",
        createdAt: Date.now(),
        location: "",
      });
    }
    return result;
  }

  async function fetchUserProfile(uid) {
    const snapshot = await get(ref(db, `users/${uid}`));
    if (snapshot.exists()) {
      setUserProfile(snapshot.val());
    }
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        await fetchUserProfile(user.uid);
      } else {
        setUserProfile(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    userProfile,
    signup,
    login,
    logout,
    loginWithGoogle,
    loginWithFacebook,
    fetchUserProfile,
    loading,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
