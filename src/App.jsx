import Card from './complements/card';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <h1>Time de eSports: Imperial | Jogadores: Gabriel "FalleN" Toledo</h1>
      <div className="cards-wrapper">
        <Card />
        <Card />
        <Card />
      </div>
    </div>
  );
}

export default App;
