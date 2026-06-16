// firebase/firebaseConfig.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// ✅ Correct Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyALvsXi9j9B3vmyieXDKZU_Wd551ii5ie4",
  authDomain: "bhumi-1e174.firebaseapp.com",
  projectId: "bhumi-1e174",// firebase/firebaseConfig.js

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// ✅ CLEAN CONFIG (no duplicate, fixed storageBucket)
const firebaseConfig = {
  apiKey: "AIzaSyALvsXi9j9B3vmyieXDKZU_Wd551ii5ie4",
  authDomain: "bhumi-1e174.firebaseapp.com",
  projectId: "bhumi-1e174",
  storageBucket: "bhumi-1e174.appspot.com", // ✅ FIXED
  messagingSenderId: "860369286337",
  appId: "1:860369286337:web:17c189585146efc9509040",
};

// ✅ INIT
const app = initializeApp(firebaseConfig);

// ✅ EXPORTS
export const db = getFirestore(app);
export const auth = getAuth(app);
  storageBucket: "bhumi-1e174.appspot.com", // ✅ FIXED
  messagingSenderId: "860369286337",
  appId: "1:860369286337:web:17c189585146efc9509040",
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Export Firestore & Auth
export const db = getFirestore(app);
export const auth = getAuth(app);
