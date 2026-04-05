import { useState, useEffect } from 'react';

function FetchPosts() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((res) => {
        if (!res.ok) throw new Error('Problème réseau');
        return res.json();
      })
      .then((data) => setArticles(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="status">Chargement des articles...</p>;
  if (error)   return <p className="status error">Erreur : {error}</p>;

  return (
    <section className="card">
      <h2>Articles — via fetch()</h2>
      <ul>
        {articles.slice(0, 8).map((article) => (
          <li key={article.id}>
            <span className="id">#{article.id}</span>
            {article.title}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default FetchPosts;