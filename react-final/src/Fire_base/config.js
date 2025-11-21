// firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBW2cYGx0HCjVVJNwOuZZasleX33QG9a3M",
  authDomain: "finaldesarrollo-d747e.firebaseapp.com",
  projectId: "finaldesarrollo-d747e",
  storageBucket: "finaldesarrollo-d747e.firebasestorage.app",
  messagingSenderId: "1072265836628",
  appId: "1:1072265836628:web:39e32630d0b5fe3f3a15c1",
  measurementId: "G-BSRE2JBTYP",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
