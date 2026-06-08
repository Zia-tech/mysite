import "./hero.css";

function Hero({ title, subtitle, buttonText }) {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>{title}</h1>
        <p>{subtitle}</p>
        <button className="btn">{buttonText}</button>
      </div>
    </section>
  );
}

export default Hero;
