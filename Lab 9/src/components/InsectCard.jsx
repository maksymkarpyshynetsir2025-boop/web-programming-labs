import { useState } from 'react';
import PrimaryButton from './PrimaryButton';

const RARITY_UA = {
  Common: 'Звичайна',
  Uncommon: 'Незвичайна',
  Rare: 'Рідкісна',
  Epic: 'Епічна',
  Legendary: 'Легендарна',
};

const STAT_LABELS = {
  power: 'Сила',
  speed: 'Швидкість',
  endurance: 'Витривалість',
};

const TAG_CLASS = {
  Запилювач: 'pollinator',
  Жук: 'beetle',
  Хижак: 'predator',
};

function InsectCard({ insect, compact = false }) {
  const { id, name, latin, description, category, rarity, stats, image, habitat } = insect;
  const [expanded, setExpanded] = useState(false);

  const cardClass = `card card-${rarity.toLowerCase()}${compact ? ' card-compact' : ''}`;

  return (
    <article className={cardClass}>
      <div className={image ? 'card-image has-image' : 'card-image'}>
        {image ? <img src={image} alt={name} /> : 'Тут буде фото'}
      </div>

      <div className="card-top">
        <span className={`tag tag-${TAG_CLASS[category]}`}>{category}</span>
        <span className={`rarity rarity-${rarity.toLowerCase()}`}>
          {compact ? rarity : `${rarity} · ${RARITY_UA[rarity]}`}
        </span>
      </div>

      <h3>{name}</h3>
      <p className="latin">{latin}</p>

      {expanded && (
        <div className="card-expanded">
          <p className="desc">{description}</p>
          {habitat && (
            <p className="card-meta">
              <b>Середовище:</b> {habitat}
            </p>
          )}

          <ul className="stats">
            {Object.entries(stats).map(([key, value]) => (
              <li key={key}>
                <span>{STAT_LABELS[key]}</span>
                <div className="bar">
                  <div style={{ width: `${value * 10}%` }} />
                </div>
                <b>{value}</b>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="card-actions">
        <PrimaryButton onClick={() => setExpanded((prev) => !prev)}>
          {expanded ? 'Згорнути' : 'Детальніше'}
        </PrimaryButton>
        <PrimaryButton to={`/bestiary/${id}`}>Сторінка виду</PrimaryButton>
      </div>
    </article>
  );
}

export default InsectCard;