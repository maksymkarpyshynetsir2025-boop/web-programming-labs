import { useParams } from 'react-router-dom';
import PrimaryButton from '../components/PrimaryButton';
import { useInsects } from '../context/InsectsContext';

const RARITY_UA = {
  Common: 'Звичайна',
  Uncommon: 'Незвичайна',
  Rare: 'Рідкісна',
  Epic: 'Епічна',
  Legendary: 'Легендарна',
};

const RARITY_NOTE = {
  Common: 'Базовий представник екосистеми, який найчастіше зустрічається в польових спостереженнях.',
  Uncommon: 'Помітний вид із виразнішою спеціалізацією, що вимагає уважнішого пошуку.',
  Rare: 'Цінний зразок із сильними характеристиками та характерною поведінкою.',
  Epic: 'Високорідкісний вид із яскравою візуальною впізнаваністю та високою ефективністю.',
  Legendary: 'Вершина колекції BUGDEX — унікальний зразок із максимальними показниками.',
};

const FIELD_TIPS = {
  Запилювач: 'Шукай у сонячні години біля квітучих рослин, галявин і садів — там зразки найактивніші.',
  Жук: 'Звертай увагу на стовбури дерев, кору, пні та нижній ярус рослинності — часто тримаються ближче до поверхні.',
  Хижак: 'Найкраще шукати на відкритих ділянках біля водойм, високої трави або кущів, де комахи чатують на здобич.',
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

function InsectDetailPage() {
  const { id } = useParams();
  const { allInsects, unlockedIds } = useInsects();
  const currentIndex = allInsects.findIndex(
  (item) => String(item.id) === String(id)
);

const insect = currentIndex !== -1 ? allInsects[currentIndex] : null;

  if (!insect) {
    return (
      <section className="detail-page">
        <div className="detail-card">
          <h1>Вид не знайдено</h1>
          <p className="desc">
            Запитуваної комахи немає у базі BUGDEX або вказано некоректний ідентифікатор.
          </p>
          <div className="detail-actions">
            <PrimaryButton to="/bestiary">Повернутися до бестіарію</PrimaryButton>
            <PrimaryButton to="/">На головну</PrimaryButton>
          </div>
        </div>
      </section>
    );
  }

  const {
    id: insectId,
    name,
    latin,
    description,
    category,
    rarity,
    stats,
    image,
    habitat,
    behavior,
    fact,
  } = insect;

  const isUnlocked = unlockedIds.includes(insectId);
  const totalStats = Object.values(stats).reduce((sum, val) => sum + val, 0);
  const prevInsect =
  allInsects[(currentIndex - 1 + allInsects.length) % allInsects.length];

  const nextInsect =
  allInsects[(currentIndex + 1) % allInsects.length];

  return (
    <section className="detail-page">
      <div className="detail-card">
        <div className="detail-left">
          <div className="detail-image">
            {image ? <img src={image} alt={name} /> : 'Тут буде фото'}
          </div>

          <div className="detail-collection-box">
            <div className="detail-collection-top">
              <span className={`rarity rarity-${rarity.toLowerCase()}`}>
                {rarity}
              </span>
              <span className={`collection-badge ${isUnlocked ? 'is-collected' : ''}`}>
                {isUnlocked ? 'Розблоковано' : 'Заблоковано'}
              </span>
            </div>

            <h3>Рідкість зразка</h3>
            <p className="desc">{RARITY_NOTE[rarity]}</p>

            {FIELD_TIPS[category] && (
              <div className="detail-passport-rows">
                <p className="card-meta">
                  <b>Порада для пошуку:</b> {FIELD_TIPS[category]}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="detail-info">
          <div className="card-top">
            <span className={`tag tag-${TAG_CLASS[category]}`}>{category}</span>
            <span className={`rarity rarity-${rarity.toLowerCase()}`}>
              {`${rarity} · ${RARITY_UA[rarity]}`}
            </span>
          </div>

          <h1>{name}</h1>
          <p className="latin">{latin}</p>
          <p className="desc">{description}</p>

          <div className="detail-blocks">
            {habitat && (
              <div className="detail-block">
                <h3>Середовище існування</h3>
                <p className="desc">{habitat}</p>
              </div>
            )}
            {behavior && (
              <div className="detail-block">
                <h3>Поведінка та спосіб життя</h3>
                <p className="desc">{behavior}</p>
              </div>
            )}
            {fact && (
              <div className="detail-block">
                <h3>Цікавий факт</h3>
                <p className="desc">{fact}</p>
              </div>
            )}
          </div>

          <div className="detail-stats-header">
            <h3>Характеристики</h3>
            <span className="detail-total">Сума балів: {totalStats} / 30</span>
          </div>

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

          <div className="detail-actions">
            <PrimaryButton to={`/bestiary/${prevInsect.id}`}>
              ← {prevInsect.name}
            </PrimaryButton>
            <PrimaryButton to={`/bestiary/${nextInsect.id}`}>
              {nextInsect.name} →
            </PrimaryButton>
            <PrimaryButton to="/bestiary">До бестіарію</PrimaryButton>
          </div>
        </div>
      </div>
    </section>
  );
}

export default InsectDetailPage;