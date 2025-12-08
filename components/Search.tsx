import { useThemeColor } from "@/hooks/use-theme-color";
import { useState } from "react";
import { TextInput } from "react-native";

export type SearchProps = {
  onChangeText?: (text: string) => void;
  value?: string;
  placeHolder?: string;
};
export const Search = (props: SearchProps) => {
  const primaryColor = useThemeColor({}, "primary");
  const textColor = useThemeColor({}, "text");
  const [query, setQuery] = useState("");

  // sync internal state when controlled `value` prop changes
  if (typeof props.value === "string" && props.value !== query) {
    setQuery(props.value);
  }

  const handleONChangeText = (text: string) => {
    setQuery(text);
    props.onChangeText?.(text);
  };

  return (
    <TextInput
      value={query}
      onChangeText={handleONChangeText}
      placeholder={
        query ? "" : props.placeHolder || "Escriba las dos letras iniciales"
      }
      className="w-full h-[45px] px-3 rounded"
      placeholderTextColor={textColor}
      style={{
        fontSize: 18,
        borderWidth: 1,
        borderColor: primaryColor,
        color: textColor,
      }}
    />
  );
};
