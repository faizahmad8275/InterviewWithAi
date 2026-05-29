import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interviewiq-1286e.firebaseapp.com",
  projectId: "interviewiq-1286e",
  storageBucket: "interviewiq-1286e.firebasestorage.app",
  messagingSenderId: "126524288784",
  appId: "1:126524288784:web:53564b31089f1820977f95"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider();

export {auth,provider}