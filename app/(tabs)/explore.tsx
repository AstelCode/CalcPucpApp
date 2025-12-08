import { ConfirmModal } from "@/components/ConfirmModal";
import { CourseList } from "@/components/CourseList";
import { Search } from "@/components/Search";
import { FloatButton } from "@/components/ui/FloatBotton";
import { ThemedText } from "@/components/ui/theme/themed-text";
import { ThemedView } from "@/components/ui/theme/themed-view";
import { useItems } from "@/hooks/useItems";
import { useSelection } from "@/hooks/useSelection";
import { usePathname, useRouter } from "expo-router";
import { navigate } from "expo-router/build/global-state/routing";
import { useEffect, useMemo, useRef, useState } from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const DUMMY_ITEMS = [
  { id: "1", name: "Algebra", finalGrade: 12 },
  { id: "2", name: "Analisis", finalGrade: 8 },
  { id: "3", name: "Calculo", finalGrade: 15 },
  { id: "4", name: "Geometria", finalGrade: 5 },
  { id: "5", name: "Fisica", finalGrade: 10 },
];

export default function TabTwoScreen() {
  const [query, setQuery] = useState("");
  const [confirmVisible, setConfirmVisible] = useState(false);
  const { selects, toggle, clear } = useSelection();
  const [leaveConfirmVisible, setLeaveConfirmVisible] = useState(false);
  const { items: savedItems, setItems: setSavedItems } = useItems(
    [],
    "courses"
  );

  const router = useRouter();
  const pathname = usePathname();
  const currentPathRef = useRef<string | null>(pathname);
  const pendingPathRef = useRef<string | null>(null);
  // bloquear cambio de pestaña si estamos en modo selección
  useEffect(() => {
    const prev = currentPathRef.current;
    if (!prev) {
      currentPathRef.current = pathname;
      return;
    }

    if (Object.keys(selects).length === 0) return;

    if (pathname !== prev) {
      pendingPathRef.current = pathname;
      router.push((prev || "/") as any);
      setLeaveConfirmVisible(true);
    } else {
      currentPathRef.current = pathname;
    }
  }, [pathname, selects]);

  const filtered = useMemo(() => {
    if (!query) return DUMMY_ITEMS;
    const q = query.trim().toLowerCase();
    return DUMMY_ITEMS.filter((it) =>
      it.name.slice(0, q.length).toLowerCase().includes(q)
    );
  }, [query]);

  const items = useMemo(() => {
    const list = query.trim() === "" ? DUMMY_ITEMS : filtered;
    return list
      .filter((it) => savedItems.findIndex((s) => s.id === it.id) === -1)
      .map((it) => ({ ...it, checked: !!selects[it.id] }))
      .slice(0, 10);
  }, [query, filtered, selects, savedItems]);

  const handleOnSelect = (id: string, checked?: boolean) => {
    toggle(id, checked);
  };

  const onSave = () => {
    setConfirmVisible(true);
  };
  const onCancel = () => {
    clear();
    setConfirmVisible(false);
  };
  const onHide = () => {
    setConfirmVisible(false);
  };
  const onConfirm = () => {
    const selectedIds = Object.keys(selects);
    if (selectedIds.length > 0) {
      const selectedItems = DUMMY_ITEMS.filter((it) => selects[it.id]).map(
        (it) => ({ ...it })
      );

      setSavedItems([...(savedItems || []), ...selectedItems]);
    }
    clear();
    setConfirmVisible(false);
    navigate("/(tabs)");
  };
  return (
    <SafeAreaView className="flex-1">
      <ThemedView className="w-screen h-screen p-4 relative">
        <View className="mb-6">
          <Search
            value={query}
            onChangeText={setQuery}
            placeHolder="Escriba las dos letras iniciales"
          />
        </View>

        {filtered.length === 0 ? (
          <View className="items-center mt-10">
            <ThemedText className="text-center text-lg">
              No se encontraron cursos.
            </ThemedText>
          </View>
        ) : (
          <CourseList selectMode items={items} onSelect={handleOnSelect} />
        )}
        {Object.keys(selects).length > 0 && (
          <FloatButton name="square.and.arrow.down" onPress={onSave} />
        )}
      </ThemedView>
      <ConfirmModal
        visible={confirmVisible}
        title="Confirmar guardado"
        message="¿Estás seguro de que deseas guardar los cambios?"
        aceptText="Guardar"
        onConfirm={onConfirm}
        onHide={onHide}
        onCancel={onCancel}
      />
      <ConfirmModal
        visible={leaveConfirmVisible}
        title="Confirmar"
        message="¿Estas seguro de cancelar la operación?"
        aceptText="Si, cancelar"
        onConfirm={() => {
          onCancel();
          setLeaveConfirmVisible(false);
          const dest = pendingPathRef.current;
          pendingPathRef.current = null;
          if (dest) router.push(dest as any);
        }}
        onCancel={() => {
          // quedarse aquí: ocultar modal y mantener selection
          setLeaveConfirmVisible(false);
        }}
        onHide={() => setLeaveConfirmVisible(false)}
      />
    </SafeAreaView>
  );
}
