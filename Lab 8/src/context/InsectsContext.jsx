import { createContext, useContext, useState } from 'react';
import { INSECTS } from '../data/insects';

const InsectsContext = createContext(null);

export function InsectsProvider({ children }) {
  const [insects, setInsects] = useState(INSECTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [unlockedIds, setUnlockedIds] = useState([1]);
  const [resources, setResources] = useState(80);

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
        insects,
        setInsects,
        searchQuery,
        setSearchQuery,
        unlockedIds,
        resources,
        collectResources,
        unlockInsect,
      }}
    >
      {children}
    </InsectsContext.Provider>
  );
}

export function useInsects() {
  const context = useContext(InsectsContext);
  if (!context) {
    throw new Error('useInsects має використовуватися всередині InsectsProvider');
  }
  return context;
}