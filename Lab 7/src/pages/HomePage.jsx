import { useState } from 'react';
import Hero from '../components/Hero';
import CategoryGrid from '../components/CategoryGrid';
import BestiaryGrid from '../components/BestiaryGrid';
import { INSECTS } from '../data/insects';


function HomePage() {
  
  
  const [insects] = useState(INSECTS);

  return (
    <>
      <Hero />
     
      <CategoryGrid insects={insects} />
      <BestiaryGrid insects={insects} />
    </>
  );
}

export default HomePage;