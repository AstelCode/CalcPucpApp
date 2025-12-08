import { ConfirmModal } from "@/components/ConfirmModal";
import { usePathname, useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";

type Options = {
  title?: string;
  message?: string;
  aceptText?: string;
};

// isBlocking: condición que provoca el bloqueo (por ejemplo selectMode o confirmVisible)
// onConfirmCancel: acción que se ejecuta si el usuario confirma "Si, cancelar" (por ejemplo limpiar selección)
export const useBlockNavigation = (
  isBlocking: boolean,
  onConfirmCancel: () => void,
  opts: Options = {}
) => {
  const pathname = usePathname();
  const router = useRouter();
  const pendingPathRef = useRef<string | null>(null);
  const currentPathRef = useRef<string | null>(pathname);
  const [leaveConfirmVisible, setLeaveConfirmVisible] = useState(false);

  useEffect(() => {
    const prev = currentPathRef.current;
    if (!prev) {
      currentPathRef.current = pathname;
      return;
    }
    if (pathname !== prev && isBlocking) {
      pendingPathRef.current = pathname;
      // volver a la ruta previa
      router.push((prev || "/") as any);
      setLeaveConfirmVisible(true);
    } else {
      currentPathRef.current = pathname;
    }
  }, [pathname, isBlocking, router]);

  const LeaveModal = (
    <ConfirmModal
      visible={leaveConfirmVisible}
      title={opts.title || "Confirmar"}
      message={
        opts.message ||
        "Hay un proceso en curso. ¿Deseas cancelar y perder los cambios?"
      }
      aceptText={opts.aceptText || "Si, cancelar"}
      onConfirm={() => {
        onConfirmCancel();
        setLeaveConfirmVisible(false);
        const dest = pendingPathRef.current;
        pendingPathRef.current = null;
        if (dest) router.push(dest as any);
      }}
      onCancel={() => setLeaveConfirmVisible(false)}
      onHide={() => setLeaveConfirmVisible(false)}
    />
  );

  return { LeaveModal, setLeaveConfirmVisible } as const;
};
