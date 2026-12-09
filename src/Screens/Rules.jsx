import { Link } from 'react-router-dom';
import questions from '../data/questions';

function Rules() {
  return (
    <div className="rules-container">
      <h2>Bienvenue, Survivant.</h2>
      <h3 className="rulestext">
        À quel point connais-tu The Last of Us ? Nous allons vite le savoir.
        <br />
        Il y a {questions.length} questions : tente d'atteindre le meilleur score pour figurer au classement.
        Il n'y a pas de temps imparti, bonne chance !
      </h3>
      <Link to="/"><button type="button" className="Btn" id="rulesBtn">Retour</button></Link>
    </div>
  );
}

export default Rules;
