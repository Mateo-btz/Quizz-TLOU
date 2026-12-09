import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth, errorMessage } from '../Firebase';
import ellie from '../Assets/images/ellie.png';

function Connexion() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const canSubmit = email !== '' && password.length >= 6 && !loading;

  const handleSubmit = e => {
    e.preventDefault();
    setLoading(true);
    signInWithEmailAndPassword(auth, email, password)
      .then(() => navigate('/Profil'))
      .catch(err => {
        setError(err);
        setPassword('');
        setLoading(false);
      });
  };

  return (
    <main className="page">
      <h1 className="page-title fade-in">Connectez-vous</h1>
      <section className="panel auth fade-in">
        <form className="auth__form" onSubmit={handleSubmit}>
          {error && <span className="error">{errorMessage(error)}</span>}
          <input className="field" onChange={e => setEmail(e.target.value)} value={email} type="email" placeholder="Email" aria-label="Email" autoComplete="email" required />
          <input className="field" onChange={e => setPassword(e.target.value)} value={password} type="password" placeholder="Mot de passe" aria-label="Mot de passe" autoComplete="current-password" required />
          <button className="btn-tlou" type="submit" disabled={!canSubmit}>
            {loading ? 'Connexion…' : 'Connexion'}
          </button>
          <p className="auth__switch">
            Pas encore de compte ? <Link to="/Inscription">Inscrivez-vous</Link>
          </p>
        </form>
        <img src={ellie} alt="Ellie" className="auth__character" />
      </section>
      <Link to="/" className="btn-tlou btn-tlou--ghost btn-tlou--small">← Retour au menu</Link>
    </main>
  );
}

export default Connexion;
