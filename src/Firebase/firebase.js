import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { doc, getFirestore } from 'firebase/firestore';

// Configuration web Firebase : ces valeurs ne sont pas secrètes, la sécurité
// repose sur les règles Firestore (voir README).
const firebaseConfig = {
  apiKey: 'AIzaSyCeXLdLSHU55T9c-yzB-ySXeopg_Hn-66E',
  authDomain: 'quiz-app-tlou.firebaseapp.com',
  projectId: 'quiz-app-tlou',
  storageBucket: 'quiz-app-tlou.appspot.com',
  messagingSenderId: '869503758350',
  appId: '1:869503758350:web:85272f8a40667f0b424c5f',
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const userDoc = uid => doc(db, 'users', uid);
