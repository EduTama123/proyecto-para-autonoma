// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { initializeAuth } from 'firebase/auth';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCy7jbe6qZeMvW7xN_JCNXst_L0N85QMZs",
  authDomain: "app-crud-c78e1.firebaseapp.com",
  databaseURL: "https://app-crud-c78e1-default-rtdb.firebaseio.com",
  projectId: "app-crud-c78e1",
  storageBucket: "app-crud-c78e1.firebasestorage.app",
  messagingSenderId: "140959650492",
  appId: "1:140959650492:web:b6a5bd93f38ec15e5e76b9"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// Inicializa Auth con persistencia
const auth = initializeAuth(app, {});

export { auth };
export default app;