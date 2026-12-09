import { Navigate, Route, Routes } from 'react-router-dom';
import Music from './Components/Music';
import Nav from './Components/Nav';
import Home from './Screens/Home';
import Rules from './Screens/Rules';
import Scores from './Screens/Scores';
import Questions from './Screens/Questions';
import Connexion from './Screens/Connexion';
import Inscription from './Screens/Inscription';
import Profil from './Screens/Profil';

function App() {
  return (
    <div className="App">
      <Music />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Questions" element={<Questions />} />
        <Route path="/Connexion" element={<Connexion />} />
        <Route path="/Inscription" element={<Inscription />} />
        <Route path="/Scores" element={<Scores />} />
        <Route path="/Rules" element={<Rules />} />
        <Route path="/Profil" element={<Profil />} />
        {/* Toute URL inconnue renvoie à l'accueil */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
