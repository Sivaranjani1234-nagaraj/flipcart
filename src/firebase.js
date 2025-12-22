/// src/firebase.js
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyD3RhcArdusIdaGTOIAVaj2Q1Z-a6vgswM",
  authDomain: "my-e-commerse-1f640.firebaseapp.com",
  projectId: "my-e-commerse-1f640",
  storageBucket: "my-e-commerse-1f640.firebasestorage.app",
  messagingSenderId: "61428374880",
  appId: "1:61428374880:web:41382b2a599148e90b9205"
};

export const app = initializeApp(firebaseConfig);
