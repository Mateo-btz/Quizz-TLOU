import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';

// Renvoie l'utilisateur connecté :
//   undefined -> état d'authentification pas encore connu (chargement)
//   null      -> personne n'est connecté
//   objet     -> utilisateur Firebase connecté
export default function useAuthUser() {
  const [user, setUser] = useState(undefined);

  // onAuthStateChanged renvoie la fonction de désabonnement
  useEffect(() => onAuthStateChanged(auth, u => setUser(u || null)), []);

  return user;
}
