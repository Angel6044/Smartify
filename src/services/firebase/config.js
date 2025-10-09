// src/services/firebase/config.js
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyA4NiaKRVZvziw1Gz6JznribeXgmijKTVU",
  authDomain: "smartify-db.firebaseapp.com",
  projectId: "smartify-db",
  storageBucket: "smartify-db.firebasestorage.app",
  messagingSenderId: "171059935295",
  appId: "1:171059935295:web:6bd46c944077fd6a52208a",
  measurementId: "G-WVHM42Q83G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const db = getFirestore(app);