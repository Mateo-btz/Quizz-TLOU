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

  if (!user || !userData) return <Loader />;

  return (
    <div className="profil-box">
      <div className="container" id="logout-container">
        <div className="logout-box">
          <Logout id="logout-desktop" />
        </div>
      </div>
      <div className="container" id="profil-container">
        <h2>Survivant {userData.pseudo}</h2>
        <h2>Meilleur score actuel : {userData.points || 0}</h2>
        <Link to="/"><button type="button" className="Btn">Retour au menu</button></Link>
        <div className="logout-box-mobile">
          <Logout id="logout-mobile" />
          <p className="deco-mobile">Déconnexion</p>
        </div>
      </div>
    </div>
  );
};

export default Profil;
