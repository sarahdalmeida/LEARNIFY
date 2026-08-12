import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "learnify-66755.firebaseapp.com",
  projectId: "learnify-66755",
  storageBucket: "learnify-66755.firebasestorage.app",
  messagingSenderId: "832592114803",
  appId: "1:832592114803:web:f9724ddf5a9fe73e93a606",
};

const app = initializeApp(firebaseConfig);

const googleAuth = getAuth(app);

export { app, googleAuth };
