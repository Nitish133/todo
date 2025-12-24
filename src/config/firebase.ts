import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// TODO: Replace with your Firebase config
// Get this from Firebase Console > Project Settings > General > Your apps
const firebaseConfig = {
    apiKey: "AIzaSyBfbYB_xyUM9bkJN_u9OAJqVqwayFFQPNk",
    authDomain: "netgpt-5776a.firebaseapp.com",
    databaseURL: "https://netgpt-5776a-default-rtdb.firebaseio.com",
    projectId: "netgpt-5776a",
    storageBucket: "netgpt-5776a.firebasestorage.app",
    messagingSenderId: "439595900960",
    appId: "1:439595900960:web:5ea3313923baf0d2729c45",
    measurementId: "G-NED6QG35GJ"
  };

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

export default app;

