import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getDoc, setDoc } from 'firebase/firestore';
import { errorMessage, useAuthUser, userDoc } from '../Firebase';
import Loader from '../Components/Loader';
import claqueur from '../Assets/images/claqueur.png';
import questions from '../data/questions';

// Durée pendant laquelle la bonne / mauvaise réponse reste affichée
const REVEAL_MS = 1200;

export default function Questions() {
  const navigate = useNavigate();
  const user = useAuthUser();

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selected, setSelected] = useState(null); // index de la réponse cliquée
  const [showScore, setShowScore] = useState(false);
  const [points, setPoints] = useState(0);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const timer = useRef(null);

  // Il faut être connecté pour jouer
  useEffect(() => {
    if (user === null) navigate('/Connexion');
  }, [user, navigate]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleAnswer = index => {
    if (selected !== null) return;
    const { correct } = questions[currentQuestion].answerOptions[index];
    setSelected(index);
    if (correct) setPoints(p => p + 1);

    timer.current = setTimeout(() => {
      setSelected(null);
      if (currentQuestion + 1 < questions.length) {
        setCurrentQuestion(q => q + 1);
      } else {
        setShowScore(true);
      }
    }, REVEAL_MS);
  };

  // Enregistre le score seulement s'il bat le meilleur score de l'utilisateur
  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    setError(null);
    try {
      const ref = userDoc(user.uid);
      const snap = await getDoc(ref);
      const best = (snap.exists() && snap.data().points) || 0;
      if (points > best) {
        await setDoc(ref, { points }, { merge: true });
      }
      navigate('/Profil');
    } catch (e) {
      setError(e);
      setSaving(false);
    }
  };

  if (!user) {
    return <main className="page"><Loader /></main>;
  }

  if (showScore) {
    const plural = points > 1 ? 's' : '';
    return (
      <main className="page">
        <section className="result fade-in">
          <img src={claqueur} alt="" className="result__image" />
          <h1 className="result__score">
            {points}<small> / {questions.length}</small>
          </h1>
          <p>Vous avez {points} bonne{plural} réponse{plural}. Voulez-vous enregistrer votre score ?</p>
          {error && <span className="error">{errorMessage(error)}</span>}
          <div className="btn-group">
            <button type="button" className="btn-tlou" onClick={handleSave} disabled={saving}>
              {saving ? 'Enregistrement…' : 'Sauvegarder'}
            </button>
            <Link to="/" className="btn-tlou">Menu</Link>
          </div>
        </section>
      </main>
    );
  }

  const { image, question, answerOptions } = questions[currentQuestion];
  const answered = selected !== null;
  const answeredCorrectly = answered && answerOptions[selected].correct;
  const progress = ((currentQuestion + (answered ? 1 : 0)) / questions.length) * 100;

  const answerClass = (option, index) => {
    if (!answered) return 'answer-btn';
    if (option.correct) return 'answer-btn is-correct';
    if (index === selected) return 'answer-btn is-wrong';
    return 'answer-btn is-dimmed';
  };

  return (
    <main className="page page--top">
      <section className="quiz">
        <div className="quiz__meta">
          <span>Question {currentQuestion + 1} / {questions.length}</span>
          <span>Score {points}</span>
        </div>
        <div className="quiz__progress" aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </div>

        <img key={image} src={image} className="quiz__image fade-in" alt="" />
        <h2 className="quiz__question">{question}</h2>

        <div className="answers">
          {answerOptions.map((option, index) => (
            <button
              type="button"
              key={option.text}
              className={answerClass(option, index)}
              onClick={() => handleAnswer(index)}
              disabled={answered}
            >
              {answered && option.correct && <i className="fas fa-check" aria-hidden="true" />}
              {answered && index === selected && !option.correct && <i className="fas fa-times" aria-hidden="true" />}
              {option.text}
            </button>
          ))}
        </div>

        <div className="feedback" role="status" aria-live="polite">
          {answered && (
            <span className={answeredCorrectly ? 'feedback--correct' : 'feedback--wrong'}>
              {answeredCorrectly ? 'Bonne réponse' : 'Mauvaise réponse'}
            </span>
          )}
        </div>
      </section>
    </main>
  );
}
