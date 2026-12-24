
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "YOUR_ACTUAL_API_KEY",
  authDomain: "bidar-explore.firebaseapp.com",
  projectId: "bidar-explore",
  storageBucket: "bidar-explore.firebasestorage.app",
  messagingSenderId: "311222365755",
  appId: "1:311222365755:web:e3bda792a9c603e4cf761e",
  measurementId: "G-46M5DB6DNF"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export async function signup(name, email, password) {
  const result = await createUserWithEmailAndPassword(
    auth, email, password
  );

  await updateProfile(result.user, {
    displayName: name
  });

  return result.user;
}

export async function login(email, password) {
  const result = await signInWithEmailAndPassword(
    auth, email, password
  );

  const token = await result.user.getIdTokenResult(true);
  const isAdmin = token.claims.admin === true;

  return {
    user: result.user,
    role: isAdmin ? "admin" : "customer"
  };
}

export function logout() {
  return signOut(auth);
}

export function observeAuth(callback) {
  return onAuthStateChanged(auth, callback);
}
