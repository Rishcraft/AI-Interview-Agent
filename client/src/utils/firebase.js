import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "ai-interview-iq-6d4f2.firebaseapp.com",
  projectId: "ai-interview-iq-6d4f2",
  storageBucket: "ai-interview-iq-6d4f2.firebasestorage.app",
  messagingSenderId: "1032391014865",
  appId: "1:1032391014865:web:1c2c804bc6ad20430e48f0"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider();

export { auth, provider };