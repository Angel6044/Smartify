// src/firebase.js
import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  getDocs,
  getDoc,
  doc,
  query,
  where,
  addDoc,
  serverTimestamp,
  orderBy,
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Collection ref names
const PRODUCTS_COL = "products";
const ORDERS_COL = "orders";

/* --- Funciones para usar en los contenedores --- */

export async function getProducts() {
  const col = collection(db, PRODUCTS_COL);
  const snapshot = await getDocs(col);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

export async function getProductsByCategory(categoryId) {
  const col = collection(db, PRODUCTS_COL);
  const q = query(col, where("category", "==", categoryId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

export async function getProductById(id) {
  const ref = doc(db, PRODUCTS_COL, id);
  const snapshot = await getDoc(ref);
  if (!snapshot.exists()) return null;
  return { id: snapshot.id, ...snapshot.data() };
}

export async function createOrder(orderData) {
  // orderData: { buyer: {name,email,phone}, items: [...], total: number }
  const col = collection(db, ORDERS_COL);
  const orderWithTimestamp = { ...orderData, createdAt: serverTimestamp() };
  const docRef = await addDoc(col, orderWithTimestamp);
  return docRef.id;
}
