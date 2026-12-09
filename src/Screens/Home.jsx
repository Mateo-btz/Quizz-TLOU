import { Link } from 'react-router-dom';
import { useAuthUser } from '../Firebase';
import logo from '../Assets/images/logo.jpg';

function Home() {
  const user = useAuthUser();

  return (
    <>
      <div className="container">
        <header>
          <img src={logo} alt="The Last of Us" id="logo" className="fade-in" />
          <h1 className="hometitle fade-in text-center">LE QUIZZ</h1>
          <h2 className="hometitle2 fade-in text-center">Testez vos connaissances sur le jeu</h2>
        </header>
      </div>
      <div className="container" id="menuBtn-box">
        <Link to="/Scores"><button type="button" className="menuBtn fade-in">Classement</button></Link>
        {user ? (
          <Link to="/Questions"><button type="button" className="menuBtn fade-in">Commencer</button></Link>
        ) : (
          <Link to="/Connexion">
            <button type="button" className="menuBtn fade-in disabled" data-tip="Connectez-vous pour jouer">
              Commencer
            </button>
          </Link>
        )}
        <Link to="/Rules"><button type="button" className="menuBtn fade-in">Voir les règles</button></Link>
      </div>
    </>
  );
}

export default Home;
