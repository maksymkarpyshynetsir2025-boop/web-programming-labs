import pollinatorsImg from '../images/Pollinators.png';
import beetlesImg from '../images/Beetles.png';
import predatorsImg from '../images/Predators.png';
import allSpeciesImg from '../images/AllSpecies.png'; 


function CategoryGrid({ insects }) {
  
  const countBy = (category) =>
    insects.filter((i) => i.category === category).length;

  const tiles = [
    { 
      id: 'all', 
      title: 'Усі види', 
      count: insects.length, 
      className: 'tile-dark tile-big', 
      image: allSpeciesImg 
    },
    { id: 'pollinators', title: 'Запилювачі', count: countBy('Запилювач'), className: 'tile-pollinator', image: pollinatorsImg },
    { id: 'beetles', title: 'Жуки', count: countBy('Жук'), className: 'tile-beetle', image: beetlesImg },
    { id: 'predators', title: 'Хижаки', count: countBy('Хижак'), className: 'tile-predator tile-wide', image: predatorsImg },
  ];

  return (
    <section className="categories">
      
      {tiles.map((tile) => (
        <div key={tile.id} className={`tile ${tile.className}`}>
          
          {tile.image && (
            <div
              className="tile-art"
              style={{ backgroundImage: `url(${tile.image})` }}
            />
          )}
          
          <span className="tile-count">Видів: {tile.count}</span>
          
          <span className="tile-title">{tile.title}</span>
        </div>
      ))}
    </section>
  );
}

export default CategoryGrid;