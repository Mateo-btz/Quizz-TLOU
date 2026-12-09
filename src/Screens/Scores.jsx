import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { collection, limit, onSnapshot, orderBy, query } from 'firebase/firestore';
import { db, useAuthUser } from '../Firebase';
import Loader from '../Components/Loader';

function Scores() {
  const me = useAuthUser();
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
    <main className="page page--top">
      <h1 className="page-title fade-in">Classement</h1>
      {error && <p className="error">Impossible de charger le classement.</p>}
      {!users && !error && <Loader />}
      {users && (
        <section className="panel scores fade-in">
          {users.length === 0 ? (
            <p className="scores-empty">Aucun score pour l'instant.</p>
          ) : (
            <table className="scores-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Survivant</th>
                  <th>Score</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, index) => {
                  const classes = [
                    index < 3 ? 'is-podium' : '',
                    me && me.uid === user.id ? 'is-me' : '',
                  ].join(' ').trim();
                  return (
                    <tr key={user.id} className={classes || undefined}>
                      <td className="rank">{index + 1}</td>
                      <td>{user.pseudo}</td>
                      <td>{user.points}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </section>
      )}
      <Link to="/" className="btn-tlou">Retour</Link>
    </main>
  );
}

export default Scores;
