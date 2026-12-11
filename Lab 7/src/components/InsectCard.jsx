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
  const { name, latin, description, category, rarity, stats, image } = insect;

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
      <p className="desc">{description}</p>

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

      <PrimaryButton>Детальніше</PrimaryButton>
    </article>
  );
}

export default InsectCard;