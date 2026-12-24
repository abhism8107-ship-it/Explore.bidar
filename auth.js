
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "YOUR_EXISTING_API_KEY",
  authDomain: "bidar-explore.firebaseapp.com",
  projectId: "bidar-explore",
  storageBucket: "bidar-explore.firebasestorage.app",
  messagingSenderId: "311222365755",
  appId: "1:311222365755:web:e3bda792a9c603e4cf761e",
  measurementId: "G-46M5DB6DNF"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// SIGNUP
document.getElementById("signupBtn")?.addEventListener("click", async () => {
  const name = document.getElementById("userName").value.trim();
  const email = document.getElementById("userEmail").value.trim();
  const password = document.getElementById("userPassword").value;
  const message = document.getElementById("accountMessage");

  if (!name || !email || !password) {
    message.textContent = "Please fill all fields.";
    return;
  }

  try {
    const result = await createUserWithEmailAndPassword(
      auth, email, password
    );

    await updateProfile(result.user, {
      displayName: name
    });

    message.textContent = "Account created successfully!";
  } catch (error) {
    message.textContent = error.message;
  }
});

// LOGIN
document.getElementById("loginBtn")?.addEventListener("click", async () => {
  const email = document.getElementById("userEmail").value.trim();
  const password = document.getElementById("userPassword").value;
  const message = document.getElementById("accountMessage");

  try {
    await signInWithEmailAndPassword(auth, email, password);
    message.textContent = "Login successful!";
  } catch (error) {
    message.textContent = error.message;
  }
});

// AUTHENTICATION STATUS
onAuthStateChanged(auth, (user) => {
  const name = document.getElementById("dashboardName");
  const profileName = document.getElementById("dashboardProfileName");
  const email = document.getElementById("dashboardEmail");
  const status = document.getElementById("dashboardStatus");

  if (user) {
    if (name) name.textContent = user.displayName || "User";
    if (profileName) profileName.textContent = user.displayName || "User";
    if (email) email.textContent = user.email;
    if (status) status.textContent = "Logged in";
  } else {
    if (name) name.textContent = "Guest";
    if (profileName) profileName.textContent = "Guest";
    if (email) email.textContent = "Not logged in";
    if (status) status.textContent = "Guest Account";
  }
});

// LOGOUT
document.getElementById("logoutBtn")?.addEventListener("click", async () => {
  try {
    await signOut(auth);
    alert("Logged out successfully!");
  } catch (error) {
    alert(error.message);
  }
});
