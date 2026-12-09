import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { setDoc } from 'firebase/firestore';
import { auth, errorMessage, userDoc } from '../Firebase';
import joel from '../Assets/images/joel.png';

const emptyForm = {
  email: '',
  pseudo: '',
  password: '',
  confirmPassword: '',
};

const Inscription = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const { email, pseudo, password, confirmPassword } = form;

  const handleChange = e => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  // Création du compte puis du document utilisateur (attendu avant la redirection)
  const handleSubmit = e => {
    e.preventDefault();
    setLoading(true);
    createUserWithEmailAndPassword(auth, email, password)
      .then(cred => setDoc(userDoc(cred.user.uid), {
        email,
        pseudo: pseudo.trim(),
        points: 0,
      }))
      .then(() => navigate('/Profil'))
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  };

  const passwordMismatch = confirmPassword !== '' && password !== confirmPassword;
  const canSubmit = pseudo.trim() !== '' && email !== '' && password.length >= 6
    && password === confirmPassword && !loading;

  return (
    <>
      <div className="container">
        <h2>Inscrivez-vous gratuitement</h2>
      </div>
      <div className="container" id="login-container">
        <div className="row">
          <div className="col">
            {error && <span className="error">{errorMessage(error)}</span>}
            {passwordMismatch && <span className="error">Les mots de passe ne correspondent pas.</span>}
            <div className="login-box">
              <form onSubmit={handleSubmit}>
                <label>
                  <input onChange={handleChange} value={email} type="email" id="email" placeholder="Email" autoComplete="email" required />
                </label>
                <label>
                  <input onChange={handleChange} value={pseudo} type="text" id="pseudo" placeholder="Pseudo" maxLength={20} required />
                </label>
                <label>
                  <input onChange={handleChange} value={password} type="password" id="password" placeholder="Mot de passe (6 caractères min.)" autoComplete="new-password" required />
                </label>
                <label>
                  <input onChange={handleChange} value={confirmPassword} type="password" id="confirmPassword" placeholder="Confirmation mot de passe" autoComplete="new-password" required />
                </label>
                <button className={`Btn btn-submit${canSubmit ? '' : ' disabled'}`} type="submit" disabled={!canSubmit}>
                  Inscription
                </button>
              </form>
            </div>
          </div>
          <div className="col">
            <div className="joeldiv">
              <img src={joel} alt="Joel" id="imgjoel" />
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <Link to="/"><button type="button" className="Btn" id="goHomeBtn">Retour au menu</button></Link>
      </div>
    </>
  );
};

export default Inscription;
