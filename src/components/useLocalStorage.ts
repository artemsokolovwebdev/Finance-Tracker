import  { useEffect, useState } from 'react'; 

export function useLocalStorage <T>(key : string, initialValue: T) { 
    const [local, setLocal] = useState<T>(() => {
    const stored = localStorage.getItem(key);

    if (!stored) {
      return initialValue;
    }

    try {
    const parsed = JSON.parse(stored);
    return parsed as T;
    } 
     catch  {
      return initialValue;
    }
  });

useEffect(() => { 
    localStorage.setItem(key, JSON.stringify(local))
  }, [key, local]);

  return [local, setLocal] as const;
}