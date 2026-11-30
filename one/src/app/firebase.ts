import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyD_4VPJt1znICRXSEyCq8Wk0W9_-fFC4jU',
  authDomain: 'thriftstore-dfb64.firebaseapp.com',
  projectId: 'thriftstore-dfb64',
  storageBucket: 'thriftstore-dfb64.firebasestorage.app',
  messagingSenderId: '297009781874',
  appId: '1:297009781874:web:02383e6727c1404c0d36eb',
  measurementId: 'G-72VTCVRJDE',
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const firebaseAuth = getAuth(app);
export const firestore = getFirestore(app);
