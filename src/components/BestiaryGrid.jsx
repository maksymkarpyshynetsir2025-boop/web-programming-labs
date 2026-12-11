import InsectCard from './InsectCard';

function BestiaryGrid({ insects }) {
  return (
    <section className="bestiary">
      <h2>Добірка видів</h2>
      <p className="section-subtitle">
        Декілька цікавих представників світу комах
      </p>
      <div className="grid">
        {insects.map((insect) => (
          <InsectCard key={insect.id} insect={insect} />
        ))}
      </div>
    </section>
  );
}

export default BestiaryGrid;