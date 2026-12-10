// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyASWCRCDcRqwA8Hq6Rjlx_PFhlEYlmg89g",
  authDomain: "cinegpt-25e8c.firebaseapp.com",
  projectId: "cinegpt-25e8c",
  storageBucket: "cinegpt-25e8c.firebasestorage.app",
  messagingSenderId: "180729590376",
  appId: "1:180729590376:web:2f05f62eb483cd911e01dd",
  measurementId: "G-NR86ZK2RVY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);