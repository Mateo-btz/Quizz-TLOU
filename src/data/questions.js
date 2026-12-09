const img = n => `${import.meta.env.BASE_URL}img/Questionsimg/question${n}.jpg`;

// Une seule réponse `correct: true` par question.
const questions = [
  {
    image: img(1),
    question: "Quel âge a Ellie la première fois qu'elle rencontre Joel ?",
    answerOptions: [
      { text: '13', correct: false },
      { text: '14', correct: true },
      { text: '15', correct: false },
      { text: '16', correct: false },
    ],
  },
  {
    image: img(2),
    question: "Comment s'appelle la cheffe des Lucioles ?",
    answerOptions: [
      { text: 'Marie', correct: false },
      { text: 'Marla', correct: false },
      { text: 'Marlène', correct: true },
      { text: 'Marjolène', correct: false },
    ],
  },
  {
    image: img(3),
    question: 'Quel est le nom de famille de Joel ?',
    answerOptions: [
      { text: 'Miller', correct: true },
      { text: 'Smith', correct: false },
      { text: 'Gordon', correct: false },
      { text: 'Grimms', correct: false },
    ],
  },
  {
    image: img(4),
    question: "Quel objet Ellie dérobe-t-elle afin de le donner à Sam ?",
    answerOptions: [
      { text: 'Une BD « Savage Starlight »', correct: false },
      { text: 'Une balle de baseball', correct: false },
      { text: 'Un poster', correct: false },
      { text: 'Un robot', correct: true },
    ],
  },
  {
    image: img(5),
    question: "Qu'est-ce qu'Ellie va troquer avec David contre des médicaments ?",
    answerOptions: [
      { text: 'Un lapin', correct: false },
      { text: 'Un fusil', correct: false },
      { text: 'Un cerf', correct: true },
      { text: 'Des munitions', correct: false },
    ],
  },
  {
    image: img(6),
    question: "Qui est le petit ami d'Abby ?",
    answerOptions: [
      { text: 'Owen', correct: true },
      { text: 'Henry', correct: false },
      { text: 'Max', correct: false },
      { text: 'Jimmy', correct: false },
    ],
  },
  {
    image: img(7),
    question: 'Pourquoi Lev est-il banni du clan des Séraphites ?',
    answerOptions: [
      { text: 'Lev est homosexuel', correct: false },
      { text: 'Lev a trahi un de ses frères', correct: false },
      { text: 'Lev voulait être un guerrier', correct: true },
      { text: "Lev s'en est pris à sa mère", correct: false },
    ],
  },
  {
    image: img(8),
    question: "Où se déroule le combat final entre Ellie et Abby ?",
    answerOptions: [
      { text: 'Eastbrook', correct: false },
      { text: 'Hillcrest', correct: false },
      { text: 'Capitol Hill', correct: false },
      { text: 'Santa Barbara', correct: true },
    ],
  },
  {
    image: img(9),
    question: "Dans quelle partie du corps d'Ellie se trouve le remède de l'humanité ?",
    answerOptions: [
      { text: 'Il circule dans son sang', correct: false },
      { text: 'Il pousse dans son cerveau', correct: true },
      { text: 'Il est dans son cœur', correct: false },
      { text: 'On ne sait pas exactement', correct: false },
    ],
  },
  {
    image: img(10),
    question: 'Avec qui Joel a-t-il failli se battre lors de la fête à Jackson ?',
    answerOptions: [
      { text: 'Jesse', correct: false },
      { text: 'Donnie', correct: false },
      { text: 'Seth', correct: true },
      { text: 'Colin', correct: false },
    ],
  },
];

export default questions;
