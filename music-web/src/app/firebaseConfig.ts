import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyA2GlB0yLZjEtDrpkeT8FoJyjzVL2-ugyI",
  authDomain: "music-web-6a6bb.firebaseapp.com",
  databaseURL: "https://music-web-6a6bb-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "music-web-6a6bb",
  storageBucket: "music-web-6a6bb.firebasestorage.app",
  messagingSenderId: "306982956504",
  appId: "1:306982956504:web:a4c47fd8737a36552416ad"
};

const app = initializeApp(firebaseConfig);
export const authFirebase = getAuth(app);
export const dbFirebase = getDatabase(app);