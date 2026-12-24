
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

// Replace these values with your Firebase Web App configuration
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
const auth = getAuth(app);

// Customer signup
async function signup(name, email, password) {
  const result = await createUserWithEmailAndPassword(
    auth, email, password
  );

  await updateProfile(result.user, {
    displayName: name
  });

  return result.user;
}

// Login (customer or admin)
async function login(email, password) {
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

// Logout
function logout() {
  return signOut(auth);
}

// Listen for login status
function observeAuth(callback) {
  return onAuthStateChanged(auth, callback);
}

// Make functions available to the website
window.ExploreAuth = {
  signup,
  login,
  logout,
  observeAuth
};

console.log("ExploreBidar Firebase initialized");
