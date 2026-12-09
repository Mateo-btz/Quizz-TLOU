import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthUser } from '../Firebase';
import ellieAvatar from '../Assets/images/Avatars/ellie-face.jpg';

const Nav = () => {
  const user = useAuthUser();
  const [isPlaying, setIsPlaying] = useState(false);

  // Synchronise l'icône avec l'état réel de la musique
  useEffect(() => {
    const audio = document.getElementById('music');
    if (!audio) return undefined;
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    if (!audio.paused) onPlay();
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    return () => {
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
    };
  }, []);

  const toggleMusic = () => {
    const audio = document.getElementById('music');
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  };

  return (
    <header className="nav">
      <div className="nav__left">
        {user ? (
          <Link to="/Profil" aria-label="Mon profil">
            <img src={ellieAvatar} alt="" className="nav__avatar" />
          </Link>
        ) : (
          <>
            <Link to="/Connexion" className="btn-tlou btn-tlou--small">Connexion</Link>
            <Link to="/Inscription" className="btn-tlou btn-tlou--small">Inscription</Link>
          </>
        )}
      </div>
      <button
        type="button"
        className="icon-btn"
        aria-label={isPlaying ? 'Couper la musique' : 'Lancer la musique'}
        onClick={toggleMusic}
      >
        <i className={`fas ${isPlaying ? 'fa-volume-up' : 'fa-volume-mute'}`} />
      </button>
    </header>
  );
};

export default Nav;
