import Hero from '../components/Hero';
import CategoryGrid from '../components/CategoryGrid';
import BestiaryGrid from '../components/BestiaryGrid';
import { useInsects } from '../context/InsectsContext';


function HomePage() {
  const { insects } = useInsects();

  return (
    <>
      <Hero />
      <CategoryGrid insects={insects} />
      <BestiaryGrid insects={insects} />
    </>
  );
}

export default HomePage;