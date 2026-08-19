import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyD-0cTfBBPsQvNwwpK-vVLX0205Uh1b9gc",
  authDomain: "emergency-coordinationplatform.firebaseapp.com",
  databaseURL:
    "https://emergency-coordinationplatform-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "emergency-coordinationplatform",
  storageBucket: "emergency-coordinationplatform.firebasestorage.app",
  messagingSenderId: "601592017068",
  appId: "1:601592017068:web:ffaa2de01ee6192a852f09",
};

const app = initializeApp(firebaseConfig);

export const database = getDatabase(app);