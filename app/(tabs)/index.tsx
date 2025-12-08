import { ConfirmModal } from "@/components/ConfirmModal";
import { CourseList } from "@/components/CourseList";
import { FloatButton } from "@/components/ui/FloatBotton";
import { ThemedView } from "@/components/ui/theme/themed-view";
import { useItems } from "@/hooks/useItems";
import { useSelection } from "@/hooks/useSelection";
import { usePathname, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const [selectMode, setSelectMode] = useState(false);
  const { selects, toggle, clear } = useSelection();
  const { items, removeByIds } = useItems([], "courses");
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [leaveConfirmVisible, setLeaveConfirmVisible] = useState(false);
  const pendingPathRef = useRef<string | null>(null);
  const pathname = usePathname();
  const currentPathRef = useRef<string | null>(pathname);
  const router = useRouter();

  /*   useEffect(() => {
    if (items.length === 0) {
      setTimeout(() => {
        router.push("/(tabs)/explore");
      }, 1000);
    }
  }, [items.length, router]); */

  // bloquear cambio de pestaña si estamos en modo selección
  useEffect(() => {
    const prev = currentPathRef.current;
    if (!prev) {
      currentPathRef.current = pathname;
      return;
    }
    if (pathname !== prev && selectMode) {
      pendingPathRef.current = pathname;
      router.push((prev || "/") as any);
      setLeaveConfirmVisible(true);
    } else {
      currentPathRef.current = pathname;
    }
  }, [pathname, selectMode, router]);

  const onDelete = (id: string) => {
    // aquí podría ir lógica para borrar en backend
  };

  const handelTrash = () => {
    if (!selectMode) {
      setSelectMode(true);
      return;
    }

    if (Object.keys(selects).length === 0) {
      setSelectMode(false);
      return;
    }
    setConfirmVisible(true);
  };

  const confirmDelete = () => {
    removeByIds(selects);
    for (const id in selects) onDelete(id);
    clear();
    setSelectMode(false);
    setConfirmVisible(false);
  };

  const handleOnCancel = () => {
    clear();
    setSelectMode(false);
    setConfirmVisible(false);
  };

  const handleOnHide = () => {
    setConfirmVisible(false);
  };

  const handleOnSelect = (id: string, checked?: boolean) => {
    if (selectMode) {
      toggle(id, checked);
      return;
    }
    router.push({ pathname: `/(tabs)/course`, params: { id } });
  };

  return (
    <SafeAreaView>
      <ThemedView className="w-screen h-screen pt-10 relative">
        <CourseList
          onSelect={handleOnSelect}
          selectMode={selectMode}
          items={items}
        />
        <FloatButton
          name={selectMode ? "square.and.arrow.down" : "trash"}
          onPress={handelTrash}
        />
        <ConfirmModal
          visible={confirmVisible}
          onConfirm={confirmDelete}
          onCancel={handleOnCancel}
          onHide={handleOnHide}
        />
        <ConfirmModal
          visible={leaveConfirmVisible}
          title="Confirmar"
          message="¿Estas seguro de cancelar la operación?"
          aceptText="Si, cancelar"
          onConfirm={() => {
            clear();
            setSelectMode(false);
            setLeaveConfirmVisible(false);
            const dest = pendingPathRef.current;
            pendingPathRef.current = null;
            if (dest) router.push(dest as any);
          }}
          onCancel={() => {
            setLeaveConfirmVisible(false);
          }}
          onHide={() => setLeaveConfirmVisible(false)}
        />
      </ThemedView>
    </SafeAreaView>
  );
}
