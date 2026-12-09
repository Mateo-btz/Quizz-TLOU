import { signOut } from 'firebase/auth';
import { auth } from '../Firebase';
import '../Switch.css';

// Interrupteur de déconnexion. `id` doit être unique dans la page
// (le profil affiche une version desktop et une version mobile).
const Logout = ({ id = 'logout-switch' }) => {
  const handleChange = event => {
    if (event.target.checked) {
      signOut(auth);
    }
  };

  return (
    <>
      <input
        onChange={handleChange}
        className="react-switch-checkbox"
        id={id}
        type="checkbox"
      />
      <label className="react-switch-label" htmlFor={id} aria-label="Déconnexion">
        <span className="react-switch-button" data-tip="Déconnexion" data-tip-pos="bottom" />
      </label>
    </>
  );
};

export default Logout;
