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
    <main className="page">
      <h1 className="page-title fade-in">Inscrivez-vous</h1>
      <section className="panel auth fade-in">
        <form className="auth__form" onSubmit={handleSubmit}>
          {error && <span className="error">{errorMessage(error)}</span>}
          {passwordMismatch && <span className="error">Les mots de passe ne correspondent pas.</span>}
          <input className="field" onChange={handleChange} value={email} type="email" id="email" placeholder="Email" aria-label="Email" autoComplete="email" required />
          <input className="field" onChange={handleChange} value={pseudo} type="text" id="pseudo" placeholder="Pseudo" aria-label="Pseudo" maxLength={20} required />
          <input className="field" onChange={handleChange} value={password} type="password" id="password" placeholder="Mot de passe (6 caractères min.)" aria-label="Mot de passe" autoComplete="new-password" required />
          <input className="field" onChange={handleChange} value={confirmPassword} type="password" id="confirmPassword" placeholder="Confirmation du mot de passe" aria-label="Confirmation du mot de passe" autoComplete="new-password" required />
          <button className="btn-tlou" type="submit" disabled={!canSubmit}>
            {loading ? 'Inscription…' : 'Inscription'}
          </button>
          <p className="auth__switch">
            Déjà inscrit ? <Link to="/Connexion">Connectez-vous</Link>
          </p>
        </form>
        <img src={joel} alt="Joel" className="auth__character" />
      </section>
      <Link to="/" className="btn-tlou btn-tlou--ghost btn-tlou--small">← Retour au menu</Link>
    </main>
  );
};

export default Inscription;
