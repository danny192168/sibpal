import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  connectAuthEmulator,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";
import "./cropper.js";
import "./uploader.js";
import "./cropper.css";
const firebaseConfig = {
  apiKey: "AIzaSyBHNJZ_-qpEZi84rHWGQA8uhW_T1PFH0vs",
  authDomain: "jeonbo.firebaseapp.com",
  projectId: "jeonbo",
  storageBucket: "jeonbo.firebasestorage.app",
  messagingSenderId: "725432933733",
  appId: "1:725432933:web:006b128564491bffc3558c",
  measurementId: "G-J2STJH4JKZ",
};

const provider = new GoogleAuthProvider();
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const user = auth.currentUser;

connectAuthEmulator(auth, "http://127.0.0.1:5100");

provider.addScope("https://www.googleapis.com/auth/contacts.readonly");

//DOM
const profileForm = document.getElementById("profile-form");
const usernameInput = document.getElementById("username");
const profileImage = document.getElementById("profile");
const loaderOverlay = document.getElementById("loader-overlay");
const errorModal = document.getElementById("error-modal");
const errorCloseBtn = document.getElementById("error-close-btn");

errorCloseBtn.addEventListener("click", () => {
  errorModal.close();
  loaderOverlay.classList.add("none");
});

onAuthStateChanged(auth, (user) => {
  if (user) {
    // User is signed ins
    console.log("User is signed in");
    console.log("user:", user);
    usernameInput.value = user.displayName || "";
    profileImage.src = user.photoURL || "assets/images/default-avatar.png";
    if (user !== null) {
      user.providerData.forEach((profile) => {
        console.log("PROFILE:");
        console.log("Sign-in provider: " + profile.providerId);
        console.log("  Provider-specific UID: " + profile.uid);
        console.log("  Name: " + profile.displayName);
        console.log("  Email: " + profile.email);
        console.log("  Photo URL: " + profile.photoURL);
        console.log("CURRENT USER:");
        console.log(auth.currentUser);
      });
    }
  } else {
    // User is signed out
    console.log("User is signed out");
  }
});

//Update profile 🥸

profileForm.addEventListener("submit", (e) => {
  e.preventDefault();
  loaderOverlay.classList.remove("none");
  const displayName = usernameInput.value;
  const profilePhotoURL = profileImage.src;

  updateProfile(auth.currentUser, {
    displayName: displayName,
    photoURL: profilePhotoURL || null,
  })
    .then(() => {
      loaderOverlay.classList.add("none");
      console.log("Profile updated successfully!");
      location.href = "../index.html";
    })
    .catch((error) => {
      // ADD ERROR HANDLING UI/UX
      errorModal.showModal();
      console.error("Error updating profile: " + error.message);
    });
});
