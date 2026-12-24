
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
  apiKey: "AIzaSyBProuHwv1deBTA6RbOoK0YOnLN7__rlN0",
  authDomain: "bidar-explore.firebaseapp.com",
  projectId: "bidar-explore",
  storageBucket: "bidar-explore.firebasestorage.app",
  messagingSenderId: "311222365755",
  appId: "1:311222365755:web:e3bda792a9c603e4cf761e",
  measurementId: "G-46M5DB6DNF"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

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

  return result.user;
}

export function logout() {
  return signOut(auth);
}

export function observeAuth(callback) {
  return onAuthStateChanged(auth, callback);
}
