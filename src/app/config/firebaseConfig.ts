// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore} from "firebase/firestore";
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBMJJWrn6V4hhvoiig0HxHMJmxQ7fQwx_s",
  authDomain: "campuslostandfound-d8d6b.firebaseapp.com",
  projectId: "campuslostandfound-d8d6b",
  storageBucket: "campuslostandfound-d8d6b.firebasestorage.app",
  messagingSenderId: "860143750615",
  appId: "1:860143750615:web:9a327485ab49e9c4a00f92"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
