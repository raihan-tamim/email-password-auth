// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyD6JevMcJb4J4tjz7pG1zrKGNd22RmDPWI",
    authDomain: "email-password-auth-6b96b.firebaseapp.com",
    projectId: "email-password-auth-6b96b",
    storageBucket: "email-password-auth-6b96b.firebasestorage.app",
    messagingSenderId: "180861402255",
    appId: "1:180861402255:web:5b9d95d5a7493b7fa244fa"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export  const auth = getAuth(app); 