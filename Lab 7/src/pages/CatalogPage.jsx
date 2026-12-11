import InsectCard from '../components/InsectCard';
import Select from '../components/Select';
import SearchInput from '../components/SearchInput';
import PrimaryButton from '../components/PrimaryButton';
import { INSECTS } from '../data/insects';

const CATEGORIES = ['Усі категорії', 'Запилювач', 'Жук', 'Хижак'];
const RARITIES = ['Будь-яка рідкість', 'Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'];


function CatalogPage() {
  return (
    <section className="catalog">
      <h1>Бестіарій</h1>
      <p className="section-subtitle">Усі види комах у колекції</p>

  
      <div className="filters">
        <Select label="Категорія" options={CATEGORIES} />
        <Select label="Рідкість" options={RARITIES} />
        <SearchInput placeholder="Пошук за назвою…" />
        <PrimaryButton>Застосувати</PrimaryButton>
      </div>

     
      <div className="grid">
        {INSECTS.map((insect) => (
          <InsectCard key={insect.id} insect={insect} compact />
        ))}
      </div>
    </section>
  );
}

export default CatalogPage;