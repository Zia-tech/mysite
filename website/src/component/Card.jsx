import "./card.css";

function Card({ title, text, buttonText }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{text}</p>
      <button className="btn">{buttonText}</button>
    </div>
  );
}

export default Card;
