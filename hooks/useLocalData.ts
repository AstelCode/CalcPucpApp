import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback } from "react";

// listeners per namespace so different hook instances can sync
const listeners = new Map<string, Set<(data: any) => void>>();

export const useLocalData = (namespace = "app") => {
  const key = `@${namespace}:data`;

  const notify = useCallback(
    (data: any) => {
      const set = listeners.get(namespace);
      if (!set) return;
      for (const l of Array.from(set)) {
        try {
          l(data);
        } catch {
          // ignore listener errors
        }
      }
    },
    [namespace]
  );

  const save = useCallback(
    async (data: any) => {
      try {
        await AsyncStorage.setItem(key, JSON.stringify(data));
        // notify other instances that data changed
        notify(data);
      } catch {
        console.warn("useLocalData save error");
      }
    },
    [key, notify]
  );

  const load = useCallback(async () => {
    try {
      const raw = await AsyncStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      console.warn("useLocalData load error", e);
      return null;
    }
  }, [key]);

  const remove = useCallback(async () => {
    try {
      await AsyncStorage.removeItem(key);
      // notify listeners that data was removed
      notify(null);
    } catch {
      console.warn("useLocalData remove error");
    }
  }, [key, notify]);

  const subscribe = useCallback(
    (listener: (data: any) => void) => {
      let set = listeners.get(namespace);
      if (!set) {
        set = new Set();
        listeners.set(namespace, set);
      }
      set.add(listener);
      return () => {
        set!.delete(listener);
        if (set!.size === 0) listeners.delete(namespace);
      };
    },
    [namespace]
  );

  return { save, load, remove, subscribe } as const;
};
