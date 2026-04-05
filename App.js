import FetchPosts  from './FetchPosts';
import AxiosUsers  from './AxiosUsers';
import './App.css';

function App() {
  return (
    <div className="app">
      <header>
        <h1>Consommer une API avec React</h1>
        <p>fetch() vs Axios — comparaison pratique</p>
      </header>
      <main>
        <FetchPosts />
        <AxiosUsers />
      </main>
    </div>
  );
}

export default App;