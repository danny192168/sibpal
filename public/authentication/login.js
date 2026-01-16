// import { initializeApp } from "firebase/app";
// import {
//   getAuth,
//   signInWithRedirect,
//   signInWithPopup,
//   GoogleAuthProvider,
//   connectAuthEmulator,
//   onAuthStateChanged,
// } from "firebase/auth";

// const firebaseConfig = {
//   apiKey: "AIzaSyBHNJZ_-qpEZi84rHWGQA8uhW_T1PFH0vs",
//   authDomain: "jeonbo.firebaseapp.com",
//   projectId: "jeonbo",
//   storageBucket: "jeonbo.firebasestorage.app",
//   messagingSenderId: "725432933733",
//   appId: "1:725432933:web:006b128564491bffc3558c",
//   measurementId: "G-J2STJH4JKZ",
// };

// const app = initializeApp(firebaseConfig);
// const auth = getAuth(app);

// connectAuthEmulator(auth, "http://127.0.0.1:5100");

// const provider = new GoogleAuthProvider();
// provider.addScope("https://www.googleapis.com/auth/contacts.readonly");
// auth.languageCode = "it";

// // DOM
// const googleButton = document.getElementById("google-btn");

// async function signInWithGooglePopup() {
//   try {
//     const result = await signInWithPopup(auth, provider);
//     // This gives you a Google Access Token and ID Token
//     const credential = GoogleAuthProvider.credentialFromResult(result);
//     const token = credential.idToken;

//     // You can use the token with signInWithCredential if needed
//   } catch (error) {
//     console.error(error);
//   }
// }

// googleButton.addEventListener("click", () => {
//   signInWithGooglePopup();
//   // add loader
// });

// onAuthStateChanged(auth, (user) => {
//   if (user) {
//     location.href = "setup-profile.html";
//     const uid = user.uid;
//     console.log("Already signed in", user);
//   } else {
//     console.log("Not yet signed in", user);
//   }
// });
