import { signOut } from 'firebase/auth';
import { auth } from '../Firebase';

const Logout = () => (
  <button type="button" className="btn-tlou btn-tlou--ghost btn-tlou--small" onClick={() => signOut(auth)}>
    <i className="fas fa-sign-out-alt" aria-hidden="true" /> Déconnexion
  </button>
);

export default Logout;
