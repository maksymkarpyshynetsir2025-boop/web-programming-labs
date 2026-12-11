import { useState } from 'react';
import InsectCard from '../components/InsectCard';
import Select from '../components/Select';
import SearchInput from '../components/SearchInput';
import { useInsects } from '../context/InsectsContext';

const CATEGORIES = ['Усі категорії', 'Запилювач', 'Жук', 'Хижак'];
const RARITIES = ['Будь-яка рідкість', 'Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'];

function CatalogPage() {
  const { insects, searchQuery, setSearchQuery } = useInsects();

  const [category, setCategory] = useState('Усі категорії');
  const [rarity, setRarity] = useState('Будь-яка рідкість');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredInsects = insects.filter((insect) => {
    const matchesCategory = category === 'Усі категорії' || insect.category === category;
    const matchesRarity = rarity === 'Будь-яка рідкість' || insect.rarity === rarity;
    const matchesText =
      !normalizedQuery ||
      insect.name.toLowerCase().includes(normalizedQuery) ||
      insect.latin.toLowerCase().includes(normalizedQuery) ||
      insect.description.toLowerCase().includes(normalizedQuery) ||
      insect.category.toLowerCase().includes(normalizedQuery) ||
      insect.rarity.toLowerCase().includes(normalizedQuery) ||
      (insect.habitat && insect.habitat.toLowerCase().includes(normalizedQuery));

    return matchesCategory && matchesRarity && matchesText;
  });

  return (
    <section className="catalog">
      <h1>Бестіарій</h1>
      <p className="section-subtitle">Усі види комах у колекції</p>

      <div className="filters">
        <Select
          label="Категорія"
          options={CATEGORIES}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <Select
          label="Рідкість"
          options={RARITIES}
          value={rarity}
          onChange={(e) => setRarity(e.target.value)}
        />
        <SearchInput
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Пошук за назвою або описом…"
        />
      </div>

      {filteredInsects.length > 0 ? (
        <div className="grid">
          {filteredInsects.map((insect) => (
            <InsectCard key={insect.id} insect={insect} compact />
          ))}
        </div>
      ) : (
        <p className="section-subtitle">
          За заданими фільтрами або пошуковим запитом комах не знайдено.
        </p>
      )}
    </section>
  );
}

export default CatalogPage;