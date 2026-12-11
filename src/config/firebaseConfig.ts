// src/config/firebaseConfig.ts
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Firebase Web App configuration (identifies the project; access is governed by Firestore rules)
const firebaseConfig = {
  apiKey: "AIzaSyBMJJWrn6V4hhvoiig0HxHMJmxQ7fQwx_s",
  authDomain: "campuslostandfound-d8d6b.firebaseapp.com",
  projectId: "campuslostandfound-d8d6b",
  storageBucket: "campuslostandfound-d8d6b.firebasestorage.app",
  messagingSenderId: "860143750615",
  appId: "1:860143750615:web:9a327485ab49e9c4a00f92",
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Initialize and export Cloud Firestore instance
export const db = getFirestore(app);
