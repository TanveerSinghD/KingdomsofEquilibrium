export interface StorageClient {
  save: <T>(key: string, value: T) => void;
  load: <T>(key: string) => T | null;
  clear: (key: string) => void;
}

export const createStorageClient = (namespace: string): StorageClient => {
  const isBrowser = typeof window !== "undefined" && !!window.localStorage;
  const memoryStore = new Map<string, string>();

  const makeKey = (key: string) => `${namespace}:${key}`;

  const write = (key: string, value: string) => {
    if (isBrowser) {
      window.localStorage.setItem(makeKey(key), value);
    } else {
      memoryStore.set(makeKey(key), value);
    }
  };

  const read = (key: string) => {
    if (isBrowser) {
      return window.localStorage.getItem(makeKey(key));
    }

    return memoryStore.get(makeKey(key)) ?? null;
  };

  const remove = (key: string) => {
    if (isBrowser) {
      window.localStorage.removeItem(makeKey(key));
    } else {
      memoryStore.delete(makeKey(key));
    }
  };

  return {
    save: <T,>(key: string, value: T) => write(key, JSON.stringify(value)),
    load: <T,>(key: string) => {
      const stored = read(key);
      if (!stored) return null;

      try {
        return JSON.parse(stored) as T;
      } catch {
        return null;
      }
    },
    clear: (key: string) => remove(key),
  };
};
