import { useState } from 'react';
import InsectCard from './InsectCard';
import PrimaryButton from './PrimaryButton';

const INITIAL_COUNT = 3;

function BestiaryGrid({ insects }) {
  const [showAll, setShowAll] = useState(false);

  const visibleInsects = showAll ? insects : insects.slice(0, INITIAL_COUNT);
  const canToggleMore = insects.length > INITIAL_COUNT;

  return (
    <section className="bestiary">
      <h2>Добірка видів</h2>
      <p className="section-subtitle">
        Декілька цікавих представників світу комах
      </p>
      <div className="grid">
        {visibleInsects.map((insect) => (
          <InsectCard key={insect.id} insect={insect} />
        ))}
      </div>
      <div className="bestiary-more">
        {canToggleMore && (
          <PrimaryButton onClick={() => setShowAll((prev) => !prev)}>
            {showAll ? 'Згорнути добірку' : 'Переглянути більше'}
          </PrimaryButton>
        )}
        <PrimaryButton to="/bestiary">Переглянути всі види</PrimaryButton>
      </div>
    </section>
  );
}

export default BestiaryGrid;