import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getDoc, setDoc } from 'firebase/firestore';
import { errorMessage, useAuthUser, userDoc } from '../Firebase';
import AnswerPopup from '../Components/AnswerPopup';
import Loader from '../Components/Loader';
import claqueur from '../Assets/images/claqueur.png';
import questions from '../data/questions';

export default function Questions() {
  const navigate = useNavigate();
  const user = useAuthUser();

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [points, setPoints] = useState(0);
  const [lastAnswerCorrect, setLastAnswerCorrect] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  // Il faut être connecté pour jouer
  useEffect(() => {
    if (user === null) navigate('/Connexion');
  }, [user, navigate]);

  const handleAnswer = correct => {
    if (correct) setPoints(p => p + 1);
    setLastAnswerCorrect(correct);

    const next = currentQuestion + 1;
    if (next < questions.length) {
      setCurrentQuestion(next);
    } else {
      setShowScore(true);
    }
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

  if (!user) return <Loader />;

  if (showScore) {
    const plural = points > 1 ? 's' : '';
    return (
      <div className="container score-container">
        <div className="score-box">
          <div className="claqueurdiv">
            <img src={claqueur} alt="" id="imgclaqueur" />
          </div>
          <h1>Vous avez {points} bonne{plural} réponse{plural} sur {questions.length}</h1>
          <p>Voulez-vous enregistrer votre score ?</p>
          {error && <span className="error">{errorMessage(error)}</span>}
          <div className="score-actions">
            <button type="button" className="Btn" onClick={handleSave} disabled={saving}>
              {saving ? 'Enregistrement…' : 'Sauvegarder'}
            </button>
            <Link to="/"><button type="button" className="Btn">Retour au menu</button></Link>
          </div>
        </div>
      </div>
    );
  }

  const { image, question, answerOptions } = questions[currentQuestion];

  return (
    <div className="container questions-container">
      <div className="question-box">
        <p className="question-counter">Question {currentQuestion + 1}/{questions.length}</p>
        <img src={image} className="question-img" alt="" />
      </div>
      {/* key : remonte la popup à chaque question pour rejouer l'animation */}
      {lastAnswerCorrect !== null && <AnswerPopup key={currentQuestion} correct={lastAnswerCorrect} />}
      <h2 className="question-text">{question}</h2>
      <div className="answer-box">
        {answerOptions.map(option => (
          <button
            type="button"
            key={option.text}
            className="answerbtn"
            onClick={() => handleAnswer(option.correct)}
          >
            {option.text}
          </button>
        ))}
      </div>
    </div>
  );
}
