import { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryGrid from './components/CategoryGrid';
import BestiaryGrid from './components/BestiaryGrid';
import Footer from './components/Footer';
import bumblebee from './images/bumblebee.png';
import stagBeetle from './images/StagBeetle.png';
import dragonfly from './images/DragonFly.png';

const INSECTS = [
  {
    id: 1,
    name: 'Джміль',
    latin: 'Bombus',
    description: 'Потужний запилювач із пухнастим корпусом та витривалим характером.',
    category: 'Запилювач',
    rarity: 'Common',
    stats: { power: 6, speed: 4, endurance: 8 },
    image: bumblebee,
  },
  {
    id: 2,
    name: 'Бабка',
    latin: 'Odonata',
    description: 'Спритна мисливиця з прозорими крилами, гострим зором і блискавичною реакцією.',
    category: 'Хижак',
    rarity: 'Uncommon',
    stats: { power: 5, speed: 9, endurance: 6 },
    image:dragonfly,
  },
  {
    id: 3,
    name: 'Жук-олень',
    latin: 'Lucanus cervus',
    description: 'Броньований гігант із потужними щелепами та ефектним дизайном.',
    category: 'Жук',
    rarity: 'Rare',
    stats: { power: 9, speed: 3, endurance: 7 },
    image: stagBeetle,
  },
];


function App() {
 
  const [insects] = useState(INSECTS);

  
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
       
        <CategoryGrid insects={insects} />
        <BestiaryGrid insects={insects} />
      </main>
      <Footer />
    </div>
  );
}

export default App;