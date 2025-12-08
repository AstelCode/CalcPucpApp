import { ThemedText } from "@/components/ui/theme/themed-text";
import { ThemedView } from "@/components/ui/theme/themed-view";
import { useThemeColor } from "@/hooks/use-theme-color";
import React from "react";
import { Modal, Pressable, View } from "react-native";

type ConfirmModalProps = {
  visible: boolean;
  title?: string;
  message?: string;
  aceptText?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  onHide?: () => void;
};

export const ConfirmModal = ({
  visible,
  title = "Confirmar",
  message = "¿Está seguro que quiere eliminar?",
  aceptText = "Eliminar",
  onConfirm,
  onCancel,
  onHide,
}: ConfirmModalProps) => {
  const background = useThemeColor({}, "cardBackground");
  const primary = useThemeColor({}, "primary");
  return (
    <Modal visible={visible} transparent animationType="fade">
      <Pressable
        style={{ flex: 1 }}
        onPress={() => {
          onHide?.();
        }}
      >
        <View className="flex-1 bg-black/50 justify-center items-center p-[20px]">
          <ThemedView
            className="w-full max-w-[420px] p-[18px] items-center gap-3"
            style={{ backgroundColor: background }}
          >
            <ThemedText type="title">{title}</ThemedText>
            <ThemedText className="mt-2  text-center" style={{ fontSize: 18 }}>
              {message}
            </ThemedText>

            <View className="flex-row mt-4 w-full justify-between px-5">
              <Pressable
                onPress={onCancel}
                className="py-3 px-6 rounded-md border-[1px]"
                style={{ borderColor: primary }}
              >
                <ThemedText>Cancelar</ThemedText>
              </Pressable>
              <Pressable
                onPress={onConfirm}
                className="py-3 px-6 rounded-md border-[1px]"
                style={{ borderColor: primary }}
              >
                <ThemedText>{aceptText}</ThemedText>
              </Pressable>
            </View>
          </ThemedView>
        </View>
      </Pressable>
    </Modal>
  );
};
