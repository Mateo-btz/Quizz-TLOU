import { Link } from 'react-router-dom';
import questions from '../data/questions';

function Rules() {
  return (
    <main className="page">
      <section className="panel rules fade-in">
        <h1 className="page-title">Bienvenue, Survivant.</h1>
        <p>À quel point connais-tu The Last of Us ? Nous allons vite le savoir.</p>
        <p>
          Il y a {questions.length} questions : tente d'atteindre le meilleur score pour figurer au classement.
          Il n'y a pas de temps imparti, bonne chance !
        </p>
        <Link to="/" className="btn-tlou">Retour</Link>
      </section>
    </main>
  );
}

export default Rules;
