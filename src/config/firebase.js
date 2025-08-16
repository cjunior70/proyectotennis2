// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC0OK4jnNa6gaGjWqE9UVRzvll8_QJrlkY",
  authDomain: "reactfirebase1-6d52c.firebaseapp.com",
  projectId: "reactfirebase1-6d52c",
  storageBucket: "reactfirebase1-6d52c.firebasestorage.app",
  messagingSenderId: "129713315988",
  appId: "1:129713315988:web:5d70ac957869f759835481"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);