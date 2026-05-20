import './card.css';

function Card() {
  return (
    <div className="card">
      <img 
        src="https://upload.wikimedia.org/wikipedia/commons/e/e6/FalleN_at_PGL_Major_Stockholm_2021.jpg" 
        alt="Fallen" 
      />
      <h3>Gabriel "FalleN" Toledo</h3>
      <p><strong>A Lenda</strong></p>
      <p><strong>Hobby:</strong> Tocar violão & Colecionar tênis</p>
      <p><strong>Filme favorito:</strong> Matrix (1999)</p>
      <p><strong>Organização:</strong> Furia</p>
      <p><strong>Cor favorita:</strong> Preto e Ouro</p>
      <button>Seguir</button>
    </div>
  );
}

export default Card;