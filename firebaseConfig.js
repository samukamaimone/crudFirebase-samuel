// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC9iirWTP61gK4JEq71Fr8VAz7pSVegFYI",
  authDomain: "crudfirebase-samuel.firebaseapp.com",
  projectId: "crudfirebase-samuel",
  storageBucket: "crudfirebase-samuel.appspot.com",
  messagingSenderId: "1003118385933",
  appId: "1:1003118385933:web:d69139d40e85a00d9cee44"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);