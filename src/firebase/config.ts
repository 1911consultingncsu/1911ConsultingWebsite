
'use client';

/**
 * Replace the values below with the ones from your personal Firebase Console.
 * Project Settings > General > Your Apps > Web App.
 */
export const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyBDQ6gYB2UMpUGXllNtGKSEmtGwTm-Uln4",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "consulting-1911-app-v2.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "consulting-1911-app-v2",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "consulting-1911-app-v2.firebasestorage.app",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "393911948231",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:393911948231:web:2c9a5609e67f8d2bcfffe2",
};
