// src/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDyTnAzpajAEByXzMuXnr44NOJXBoqKxiE",
  authDomain: "smart-inventory-emna.firebaseapp.com",
  projectId: "smart-inventory-emna",
  appId: "1:1065900579564:web:8af7593ac2af664b6623c9"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
