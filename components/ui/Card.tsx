import { useThemeColor } from "@/hooks/use-theme-color";
import { useTheme } from "@react-navigation/native";
import { Pressable } from "react-native";
import { PressableProps } from "react-native/Libraries/Components/Pressable/Pressable";

export type CardProps = PressableProps & {};
export const Card = ({ className, style, ...props }: CardProps) => {
  const bgColor = useThemeColor({}, "cardBackground");
  const borderColor = useThemeColor({}, "border");
  const theme = useTheme();

  return (
    <Pressable
      className={
        `${theme.dark ? "border-[0.3px]" : "border-[1px]"}` + " " + className
      }
      style={{
        backgroundColor: bgColor,
        borderColor: borderColor,
        ...(style as Record<string, any>),
      }}
      {...props}
    ></Pressable>
  );
};
