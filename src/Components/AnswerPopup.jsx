import '../Popup.css';

// Bandeau « Bonne / Mauvaise réponse » qui apparaît puis disparaît
function AnswerPopup({ correct }) {
  return (
    <div className={`popup ${correct ? 'green-popup' : 'red-popup'}`} role="status">
      <i className={`fas ${correct ? 'fa-check-circle' : 'fa-times-circle'}`} />
      <h3 className="popup-text">{correct ? 'Bonne réponse' : 'Mauvaise réponse'}</h3>
    </div>
  );
}

export default AnswerPopup;
