// Import the functions you need from the SDKs you need
import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDwIZpYgk8M3kmDZXsIRrzzZwS73zKVOgs",
  authDomain: "preptech47.firebaseapp.com",
  projectId: "preptech47",
  storageBucket: "preptech47.appspot.com",
 // FIXED
  messagingSenderId: "14722369383",
  appId: "1:14722369383:web:4474d695013a080290d1c2",
  measurementId: "G-293R00X11E",
};

// Initialize Firebase correctly
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Auth
export const auth = getAuth(app);

// Firestore DB
export const db = getFirestore(app);

// Storage (NOW WORKS)
export const storage = getStorage(app);
