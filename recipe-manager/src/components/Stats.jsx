import '../styles/Stats.css';

export default function Stats() {
  return (
    <section className="stats-section">
      <div className="stat">
        <h2>10,000+</h2>
        <p>Curated Recipes</p>
      </div>
      <div className="stat">
        <h2>50,000+</h2>
        <p>Happy Cooks</p>
      </div>
      <div className="stat">
        <h2>4.9</h2>
        <p>Average Rating</p>
      </div>
      <div className="cta">
        <h3>Ready to Transform Your Cooking?</h3>
        <p>Join thousands of home cooks who have already discovered their perfect recipes.</p>
        <button>Start Cooking Today</button>
      </div>
    </section>
  );
}
