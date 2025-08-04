// Import the functions you need from the SDKs you need
import { getAuth } from "firebase/auth";
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAQqF_zgtBTd7vJH8jQfZTU2Qf_cAFk5B0",
  authDomain: "my-first-firebase-a26a3.firebaseapp.com",
  projectId: "my-first-firebase-a26a3",
  storageBucket: "my-first-firebase-a26a3.firebasestorage.app",
  messagingSenderId: "291594753115",
  appId: "1:291594753115:web:58bc322b8053aa7db71b7e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth= getAuth(app)