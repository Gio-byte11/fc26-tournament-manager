import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA-lcgI4ZAKK5CwA550sfF2gb_B42Nt26Y",
  authDomain: "copa-fc26.firebaseapp.com",
  projectId: "copa-fc26",
  storageBucket: "copa-fc26.firebasestorage.app",
  messagingSenderId: "244172538798",
  appId: "1:244172538798:web:51af7b157cc9ce37e3fe3f",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

export const auth = getAuth(app);