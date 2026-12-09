import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { onSnapshot } from 'firebase/firestore';
import { useAuthUser, userDoc } from '../Firebase';
import Logout from '../Components/Logout';
import Loader from '../Components/Loader';

const Profil = () => {
  const navigate = useNavigate();
  const user = useAuthUser();
  const [userData, setUserData] = useState(null);

  // Redirige vers l'accueil si personne n'est connecté (ou après déconnexion)
  useEffect(() => {
    if (user === null) navigate('/');
  }, [user, navigate]);

  // Pseudo + meilleur score, mis à jour en temps réel
  useEffect(() => {
    if (!user) return undefined;
    return onSnapshot(
      userDoc(user.uid),
      snap => setUserData(snap.exists() ? snap.data() : {}),
      err => {
        console.error(err);
        setUserData({});
      }
    );
  }, [user]);

  if (!user || !userData) {
    return <main className="page"><Loader /></main>;
  }

  return (
    <main className="page">
      <section className="panel profile fade-in">
        <div className="profile__info">
          <span className="profile__label">Survivant</span>
          <h1 className="profile__name">{userData.pseudo}</h1>
          <span className="profile__label">Meilleur score</span>
          <span className="profile__best">{userData.points || 0}</span>
          <div className="btn-group">
            <Link to="/Questions" className="btn-tlou">Jouer</Link>
            <Link to="/" className="btn-tlou">Menu</Link>
            <Logout />
          </div>
        </div>
      </section>
    </main>
  );
};

export default Profil;
