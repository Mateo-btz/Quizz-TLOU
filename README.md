# Le Quizz – The Last of Us

Petit quiz web (React 19 + Vite + Firebase) sur l'univers de *The Last of Us* (parties I et II) :
10 questions, création de compte, sauvegarde du meilleur score et classement en temps réel.

## Fonctionnalités

- Inscription / connexion par email (Firebase Authentication)
- Quiz de 10 questions illustrées, avec retour « bonne / mauvaise réponse »
- Sauvegarde du **meilleur** score dans Firestore
- Classement des joueurs mis à jour en temps réel
- Vidéo d'ambiance et musique du jeu (activable depuis l'icône son)

## Lancer le projet

Prérequis : Node.js 20.19+ (testé avec Node 26 LTS).

```bash
npm install
npm run dev      # serveur de développement sur http://localhost:3000
npm run build    # build de production dans dist/
npm run preview  # sert le build localement
npm run lint     # ESLint
```

## Structure

```
src/
  Components/   Nav, Musique, popup de réponse, interrupteur de déconnexion…
  Screens/      Pages (Accueil, Questions, Classement, Profil…)
  Firebase/     Configuration Firebase (API modulaire), hook useAuthUser, messages d'erreur
  data/         Questions du quiz
index.html      Point d'entrée Vite
public/
  img/          Images des questions
  font/         Police Press Gothic
```

## Ajouter / modifier une question

Tout se passe dans [`src/data/questions.js`](src/data/questions.js) : une image dans
`public/img/Questionsimg/`, l'intitulé et 4 réponses dont **une seule** avec `correct: true`.

## Firebase

La configuration web se trouve dans `src/Firebase/firebase.js`. Ces clés ne sont pas secrètes
(elles sont visibles par tout navigateur) : la sécurité repose sur les **règles Firestore**.
Exemple de règles adaptées :

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```
