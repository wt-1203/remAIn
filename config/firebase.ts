import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyDSq4eqvzzt8rXdWwrwxgTnxuirmd859xQ",
    authDomain: "remain-a7a87.firebaseapp.com",
    projectId: "remain-a7a87",
    storageBucket: "remain-a7a87.firebasestorage.app",
    messagingSenderId: "556347506736",
    appId: "1:556347506736:web:b05553fbc4c58e4d706df5"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export { app };
