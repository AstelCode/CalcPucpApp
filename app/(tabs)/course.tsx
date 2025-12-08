import { ThemedText } from "@/components/ui/theme/themed-text";
import { ThemedView } from "@/components/ui/theme/themed-view";
import { useItems } from "@/hooks/useItems";
import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CourseScreen() {
  const { id } = useLocalSearchParams();
  const { getItem, items } = useItems([], "courses");
  const [course, setCourse] = useState<any>(null);

  // recarga el curso cuando cambia el id o cuando cambian los items
  useEffect(() => {
    let mounted = true;
    (async () => {
      if (!id) return;
      const c = await getItem(id as string);
      if (!mounted) return;
      setCourse(c ?? null);
      console.log("CourseScreen loaded id=", id, "itemsCount=", items.length);
    })();

    return () => {
      mounted = false;
    };
    // dependemos de id, items y getItem para recargar cuando los datos locales llegan
  }, [items]);

  return (
    <SafeAreaView>
      <ThemedView className="w-screen h-screen">
        <View className="w-full h-20 items-center justify-center">
          <ThemedText type="title">{course?.name}</ThemedText>
        </View>
      </ThemedView>
    </SafeAreaView>
  );
}
