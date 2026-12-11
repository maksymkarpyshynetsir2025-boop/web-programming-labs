import InsectCard from './InsectCard';
import PrimaryButton from './PrimaryButton';
 

const FEATURED_COUNT = 3;

function BestiaryGrid({ insects }) {
  const featured = insects.slice(0, FEATURED_COUNT);

  return (
    <section className="bestiary">
      <h2>Добірка видів</h2>
      <p className="section-subtitle">
        Декілька цікавих представників світу комах
      </p>
      <div className="grid">
        {featured.map((insect) => (
          <InsectCard key={insect.id} insect={insect} />
        ))}
      </div>
      <div className="bestiary-more">
        <PrimaryButton to="/bestiary">Переглянути всі види</PrimaryButton>
      </div>
    </section>
  );
}

export default BestiaryGrid;