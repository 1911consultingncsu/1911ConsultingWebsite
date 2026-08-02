'use client';

import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getAuth, Auth } from 'firebase/auth';
import { getStorage, FirebaseStorage } from 'firebase/storage';
import { firebaseConfig } from './config';

let app: FirebaseApp;
let firestore: Firestore;
let auth: Auth;
let storage: FirebaseStorage;

/**
 * Initializes Firebase services if they haven't been initialized already.
 * Includes basic validation to prevent crashes due to missing configuration.
 */
export function initializeFirebase() {
  if (getApps().length > 0) {
    app = getApp();
  } else {
    // Gracefully handle missing API key to allow app to start
    if (!firebaseConfig.apiKey || firebaseConfig.apiKey.includes('placeholder')) {
      console.warn("Firebase is using a placeholder API key. Please configure your environment variables.");
    }
    app = initializeApp(firebaseConfig);
  }
  
  try {
    firestore = getFirestore(app);
    auth = getAuth(app);
    storage = getStorage(app);
  } catch (e) {
    console.error("Error initializing Firebase services:", e);
  }

  return { app, firestore, auth, storage };
}

// Getters for non-hook usage
export const getFirebaseApp = () => app || initializeFirebase().app;
export const getFirestoreInstance = () => firestore || initializeFirebase().firestore;
export const getAuthInstance = () => auth || initializeFirebase().auth;
export const getStorageInstance = () => storage || initializeFirebase().storage;

// Re-export services for convenience
export { getFirestoreInstance as getFirestore, getStorageInstance as getStorage };

// Re-export all provider hooks and Firebase functionality
export * from './provider';
export * from './auth/use-user';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
