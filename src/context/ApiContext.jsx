import { createContext, useContext, useState, useEffect } from 'react';
import { setLoadingCallback } from '../api';
import { setApiKey as setUserApiKey } from '../user';

const ApiContext = createContext(null);

export function ApiProvider({ children }) {
  const [loading, setLoading] = useState(false);
  const [apiKey, setApiKeyState] = useState(null);

  useEffect(() => {
    setLoadingCallback((show) => setLoading(show));
  }, []);

  const setApiKey = (key) => {
    setApiKeyState(key);
    setUserApiKey(key);
  };

  return (
    <ApiContext.Provider value={{ loading, apiKey, setApiKey }}>
      {children}
    </ApiContext.Provider>
  );
}

export function useApi() {
  const ctx = useContext(ApiContext);
  if (!ctx) throw new Error('useApi must be used within ApiProvider');
  return ctx;
}
