// Traduction des erreurs Firebase les plus courantes
const messages = {
  'auth/invalid-email': "L'adresse email n'est pas valide.",
  'auth/user-not-found': 'Email ou mot de passe incorrect.',
  'auth/wrong-password': 'Email ou mot de passe incorrect.',
  'auth/invalid-credential': 'Email ou mot de passe incorrect.',
  'auth/email-already-in-use': 'Un compte existe déjà avec cette adresse email.',
  'auth/weak-password': 'Le mot de passe doit contenir au moins 6 caractères.',
  'auth/too-many-requests': 'Trop de tentatives. Réessayez dans quelques minutes.',
  'auth/network-request-failed': 'Erreur réseau. Vérifiez votre connexion.',
};

export default function errorMessage(error) {
  if (!error) return '';
  return messages[error.code] || error.message || 'Une erreur est survenue.';
}
