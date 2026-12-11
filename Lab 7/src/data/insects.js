import bumblebee from '../images/bumblebee.png';
import stagBeetle from '../images/StagBeetle.png';
import dragonfly from '../images/DragonFly.png';
import swallowtail from '../images/Swallowtail.png';
import mantis from '../images/Mantis.png';
import goliath from '../images/GoliathBeetle.png';

export const INSECTS = [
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
    image: dragonfly,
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
  {
    id: 4,
    name: 'Богомол',
    latin: 'Mantis religiosa',
    description: 'Терплячий мисливець із засідки, що завмирає й чекає потрібного моменту.',
    category: 'Хижак',
    rarity: 'Rare',
    stats: { power: 6, speed: 5, endurance: 4 },
    image: mantis,
  },
  {
    id: 5,
    name: 'Махаон',
    latin: 'Papilio machaon',
    description: 'Витончений метелик із великими жовто-чорними крилами та плавним польотом.',
    category: 'Запилювач',
    rarity: 'Epic',
    stats: { power: 2, speed: 7, endurance: 5 },
    image: swallowtail,
  },
  {
    id: 6,
    name: 'Жук-голіаф',
    latin: 'Goliathus',
    description: 'Один із найважчих жуків світу, справжній гігант тропічних лісів Африки.',
    category: 'Жук',
    rarity: 'Legendary',
    stats: { power: 10, speed: 2, endurance: 9 },
    image: goliath,
  },
];