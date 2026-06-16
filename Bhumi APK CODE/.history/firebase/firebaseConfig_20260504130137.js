// firebase/firebaseConfig.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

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
