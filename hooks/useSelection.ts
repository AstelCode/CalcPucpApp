import { useCallback, useState } from "react";

export const useSelection = (initial: Record<string, boolean> = {}) => {
  const [selects, setSelects] = useState<Record<string, boolean>>(initial);

  const toggle = useCallback((id: string, checked?: boolean) => {
    if (checked) {
      setSelects((prev) => ({ ...prev, [id]: checked }));
    } else {
      setSelects((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    }
  }, []);

  const clear = useCallback(() => setSelects({}), []);

  return { selects, toggle, clear } as const;
};
