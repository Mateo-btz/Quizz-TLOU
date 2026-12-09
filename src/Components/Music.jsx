import bgVideoMp4 from '../Assets/videos/loadingscreen.mp4';
import bgVideoWebm from '../Assets/videos/loadingscreen.webm';
import music from '../Assets/music/theme.mp3';

// Vidéo d'arrière-plan + musique du thème.
// Les navigateurs bloquent souvent l'autoplay du son : le bouton de la Nav
// permet de lancer / couper la musique.
function Music() {
  return (
    <div>
      <video muted autoPlay loop playsInline id="bgvid">
        <source src={bgVideoWebm} type="video/webm" />
        <source src={bgVideoMp4} type="video/mp4" />
      </video>
      <audio loop autoPlay src={music} id="music" />
    </div>
  );
}

export default Music;
