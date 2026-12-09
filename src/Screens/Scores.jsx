import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { collection, limit, onSnapshot, orderBy, query } from 'firebase/firestore';
import { db } from '../Firebase';
import Loader from '../Components/Loader';

function Scores() {
  const [users, setUsers] = useState(null);
  const [error, setError] = useState(null);

  // Abonnement temps réel au classement, coupé quand on quitte la page
  useEffect(() => {
    const q = query(collection(db, 'users'), orderBy('points', 'desc'), limit(50));
    return onSnapshot(
      q,
      snapshot => setUsers(snapshot.docs.map(d => ({ id: d.id, ...d.data() }))),
      err => setError(err)
    );
  }, []);

  return (
    <>
      {error && <p className="error">Impossible de charger le classement.</p>}
      {!users && !error && <Loader />}
      {users && (
        <table className="table table-striped" id="table">
          <thead>
            <tr>
              <th>Classement</th>
              <th>Pseudo</th>
              <th>Score</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={user.id}>
                <td>{index + 1}</td>
                <td>{user.pseudo}</td>
                <td>{user.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <Link to="/"><button type="button" className="Btn">Retour</button></Link>
    </>
  );
}

export default Scores;
