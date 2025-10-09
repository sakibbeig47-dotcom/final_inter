// Import the functions you need from the SDKs you need
import { initializeApp,getApp,getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDwIZpYgk8M3kmDZXsIRrzzZwS73zKVOgs",
  authDomain: "preptech47.firebaseapp.com",
  projectId: "preptech47",
  storageBucket: "preptech47.firebasestorage.com",
  messagingSenderId: "14722369383",
  appId: "1:14722369383:web:4474d695013a080290d1c2",
  measurementId: "G-293R00X11E"
};

// Initialize Firebase
const app = !getApps.length ? initializeApp(firebaseConfig):getApp();
export const auth = getAuth(app);
export const db=getFirestore(app);