import { initializeApp } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyB5c9XqOwE_GudenvKrSWwdWc5zpvNHwc0",
  authDomain: "random-501.firebaseapp.com",
  databaseURL:
    "https://random-501-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "random-501",
  storageBucket: "random-501.firebasestorage.app",
  messagingSenderId: "543383483728",
  appId: "1:543383483728:web:bb7be4ed4ed5a55b436855",
  measurementId: "G-71RVV4XD2H",
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
