import { useState, useEffect } from 'react';
import axios from 'axios';

function AxiosUsers() {
  const [users, setUsers]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState(null);

  useEffect(() => {
    axios
      .get('https://jsonplaceholder.typicode.com/users')
      .then((res) => setUsers(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="status">Chargement des utilisateurs...</p>;
  if (error)   return <p className="status error">Erreur : {error}</p>;

  return (
    <section className="card">
      <h2>Utilisateurs — via Axios</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <strong>{user.name}</strong>
            <span className="detail">{user.email}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default AxiosUsers;