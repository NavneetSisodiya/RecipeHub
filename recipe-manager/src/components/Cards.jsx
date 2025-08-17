import '../styles/Cards.css';

export default function Cards() {
  const cardData = [
    { title: "AI-Powered Suggestions", desc: "Get personalized recipe recommendations based on your preferences, dietary needs, and available ingredients." },
    { title: "Smart Meal Planning", desc: "Plan your weekly meals effortlessly and generate automatic grocery lists to save time and reduce waste." },
    { title: "Community Reviews", desc: "Share your cooking experiences and discover highly-rated recipes from our passionate cooking community." }
  ];

  return (
    <section className="cards-section">
      {cardData.map((card, idx) => (
        <div key={idx} className="card">
          <h3>{card.title}</h3>
          <p>{card.desc}</p>
        </div>
      ))}
    </section>
  );
}
