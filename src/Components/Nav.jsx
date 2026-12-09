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
    <div className="container" id="nav-container">
      <nav>
        {user ? (
          <Link to="/Profil">
            <span data-tip="Profil" data-tip-pos="bottom">
              <img src={ellieAvatar} alt="Profil" id="avatar-nav" />
            </span>
          </Link>
        ) : (
          <>
            <Link to="/Connexion"><button type="button" className="loginBtn">Connexion</button></Link>
            <Link to="/Inscription"><button type="button" className="loginBtn">Inscription</button></Link>
          </>
        )}
        <button
          type="button"
          id="mute"
          aria-label={isPlaying ? 'Couper la musique' : 'Lancer la musique'}
          onClick={toggleMusic}
        >
          <i className={`fas ${isPlaying ? 'fa-volume-up' : 'fa-volume-mute'}`} />
        </button>
      </nav>
    </div>
  );
};

export default Nav;
