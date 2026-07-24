import { initializeApp } from "firebase/app";
import { getAuth, signInAnonymously } from "firebase/auth";
import { initializeFirestore } from "firebase/firestore";

// Config from firebase-applet-config.json
const firebaseConfig = {
  apiKey: "AIzaSyBfTNfKFCuZh4DMSLF0f0Rz2jvWQzckdYM",
  authDomain: "coherent-oxide-k6tp2.firebaseapp.com",
  projectId: "coherent-oxide-k6tp2",
  storageBucket: "coherent-oxide-k6tp2.firebasestorage.app",
  messagingSenderId: "1004429100494",
  appId: "1:1004429100494:web:87f2e6eec650913b7a979f"
};

const databaseId = "ai-studio-73f620f2-6bbf-4b3a-83b6-590be7ae5c0c";

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth
export const auth = getAuth(app);

// Initialize Firestore with specific database ID
export const db = initializeFirestore(app, {}, databaseId);

export { signInAnonymously };
