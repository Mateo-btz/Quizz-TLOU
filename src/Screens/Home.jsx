import { Link } from 'react-router-dom';
import { useAuthUser } from '../Firebase';
import logo from '../Assets/images/logo.jpg';

function Home() {
  const user = useAuthUser();

  return (
    <main className="page">
      <header className="home-header fade-in">
        <img src={logo} alt="The Last of Us" className="home-logo" />
        <h1 className="home-title">LE QUIZZ</h1>
        <p className="home-subtitle">Testez vos connaissances sur le jeu</p>
      </header>
      <nav className="btn-group fade-in" aria-label="Menu principal">
        {user ? (
          <Link to="/Questions" className="btn-tlou">Commencer</Link>
        ) : (
          <Link to="/Connexion" className="btn-tlou is-disabled" data-tip="Connectez-vous pour jouer">
            Commencer
          </Link>
        )}
        <Link to="/Scores" className="btn-tlou">Classement</Link>
        <Link to="/Rules" className="btn-tlou">Règles</Link>
      </nav>
    </main>
  );
}

export default Home;
