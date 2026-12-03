import {initializeApp} from "firebase/app";
import{getFirestore} from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyCHlRR_nkG8v6tMpKoago0Ri2jaBK658zI",
    authDomain: "campuslostandfound-4bbe5.firebaseapp.com",
    projectId: "campuslostandfound-4bbe5",
    storageBucket: "campuslostandfound-4bbe5.firebasestorage.app",
    messagingSenderId: "781345450817",
    appId: "1:781345450817:web:ba73cf5a20acb95b8d0fc0"
  };

  const app = initializeApp(firebaseConfig);

  export const db = getFirestore(app);