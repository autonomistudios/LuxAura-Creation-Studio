import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getFunctions } from 'firebase/functions';

const firebaseConfig = {
    apiKey: "AIzaSyAWM56EIVa5z7HD6PqFDDozfj7OModBhac",
    authDomain: "noir-kinetic.firebaseapp.com",
    projectId: "noir-kinetic",
    storageBucket: "noir-kinetic.firebasestorage.app",
    messagingSenderId: "536886112386",
    appId: "1:536886112386:web:d095bbedb2cb195e36849b",
    measurementId: "G-GMVD7Y4Q2B"
};

const app = initializeApp(firebaseConfig);


export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const functions = getFunctions(app);
export const googleProvider = new GoogleAuthProvider();

export default app;
