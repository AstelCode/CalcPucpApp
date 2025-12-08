import { useLocalData } from "@/hooks/useLocalData";
import { Course } from "@/types/Course";
import { useCallback, useEffect, useState } from "react";

export const useItems = (initial: Course[] = [], namespace = "items") => {
  const { save, load, subscribe } = useLocalData(namespace);
  const [items, setItems] = useState<Course[]>(initial);
  const [loaded, setLoaded] = useState(false);

  // cargar desde storage al montar
  useEffect(() => {
    let mounted = true;
    (async () => {
      const saved = await load();
      if (!mounted) return;
      if (Array.isArray(saved)) {
        setItems(saved as Course[]);
      }
      // marcar que la carga inicial terminó (incluso si no hay saved)
      setLoaded(true);
    })();

    // subscribe to external changes so different components sync
    const unsub = subscribe((data: any) => {
      if (!mounted) return;
      if (Array.isArray(data)) setItems(data as Course[]);
      if (data === null) setItems([]);
    });

    return () => {
      mounted = false;
      unsub();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // guardar en storage cuando cambian
  useEffect(() => {
    if (!loaded) return; // evitar sobrescribir antes de la carga inicial
    save(items);
  }, [items, save, loaded]);

  const removeByIds = useCallback((ids: Record<string, boolean>) => {
    setItems((prev) => prev.filter((it) => !ids[it.id]));
  }, []);

  const set = useCallback((next: Course[]) => {
    // ensure no duplicate ids when setting
    const map = new Map<string, Course>();
    for (const it of next) map.set(it.id, it);
    setItems(Array.from(map.values()));
  }, []);

  const getItem = useCallback(
    async (id: string) => {
      // siempre cargar la versión más reciente desde storage
      const saved = await load();
      let source: Course[] = items;
      if (Array.isArray(saved)) {
        // sincronizar estado local con lo cargado
        source = saved as Course[];
        setItems(source);
      }
      return source.find((it) => it.id === id);
    },
    [load, items]
  );

  return { items, setItems: set, removeByIds, getItem } as const;
};
