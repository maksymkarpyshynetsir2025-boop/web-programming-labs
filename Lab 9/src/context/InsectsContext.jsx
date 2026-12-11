
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from 'react';

import { getInsects } from '../services/InsectService';
import INSECT_IMAGES from '../services/InsectImages';

const InsectsContext = createContext(null);

export function InsectsProvider({ children }) {
  const [allInsects, setAllInsects] = useState([]);
  const [insects, setInsects] = useState([]);

  const [searchQuery, setSearchQuery] = useState('');
  const [unlockedIds, setUnlockedIds] = useState([1]);
  const [resources, setResources] = useState(80);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  
  const loadInsects = useCallback(async (filters = {}) => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await getInsects(filters);

      const insectsWithImages = data.map((insect) => ({
        ...insect,
        image: INSECT_IMAGES[insect.imageKey],
      }));

      setInsects(insectsWithImages);

    
      if (!filters.category && !filters.rarity) {
        setAllInsects(insectsWithImages);
      }
    } catch (err) {
      setError('Не вдалося завантажити комах із сервера.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  
  useEffect(() => {
    loadInsects();
  }, [loadInsects]);

  const collectResources = (amount = 40) => {
    setResources((prev) => prev + amount);
  };

 
  const unlockInsect = (id, cost) => {
    if (unlockedIds.includes(id)) return false;
    if (resources < cost) return false;

    setResources((prev) => prev - cost);
    setUnlockedIds((prev) => [...prev, id]);

    return true;
  };

  return (
    <InsectsContext.Provider
      value={{
        allInsects,
        insects,
        setInsects,
        searchQuery,
        setSearchQuery,
        unlockedIds,
        resources,
        collectResources,
        unlockInsect,
        isLoading,
        error,
        loadInsects,
      }}
    >
      {children}
    </InsectsContext.Provider>
  );
}

export function useInsects() {
  const context = useContext(InsectsContext);

  if (!context) {
    throw new Error(
      'useInsects має використовуватися всередині InsectsProvider'
    );
  }

  return context;
}
