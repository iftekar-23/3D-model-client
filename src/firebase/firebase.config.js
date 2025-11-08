
import { getAuth } from "firebase/auth";
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCdRv4RW1XohbD-T0dMH9Zq3CdOR3jJtSA",
  authDomain: "d-model-64a0f.firebaseapp.com",
  projectId: "d-model-64a0f",
  storageBucket: "d-model-64a0f.firebasestorage.app",
  messagingSenderId: "403194025317",
  appId: "1:403194025317:web:a0b307150fcf2478c7fd8c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
