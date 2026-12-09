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
    <>
      <div className="container">
        <h2>Connectez-vous</h2>
      </div>
      <div className="container" id="login-container">
        <div className="row">
          <div className="col">
            {error && <span className="error">{errorMessage(error)}</span>}
            <div className="login-box">
              <form onSubmit={handleSubmit}>
                <label>
                  <input onChange={e => setEmail(e.target.value)} value={email} type="email" placeholder="Email" autoComplete="email" required />
                </label>
                <label>
                  <input onChange={e => setPassword(e.target.value)} value={password} type="password" placeholder="Mot de passe" autoComplete="current-password" required />
                </label>
                <button className={`Btn btn-submit${canSubmit ? '' : ' disabled'}`} type="submit" disabled={!canSubmit}>
                  Connexion
                </button>
              </form>
            </div>
          </div>
          <div className="col">
            <div className="elliediv">
              <img src={ellie} alt="Ellie" id="imgellie" />
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <Link to="/"><button type="button" className="Btn" id="goHomeBtn">Retour au menu</button></Link>
      </div>
    </>
  );
}

export default Connexion;
