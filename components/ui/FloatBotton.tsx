import { Pressable } from "react-native";
import { IconSymbol, IconSymbolName } from "./theme/icon-symbol";
type FloatButtonProps = {
  onPress?: () => void;
  name: IconSymbolName;
};
export const FloatButton = ({ onPress, name }: FloatButtonProps) => {
  return (
    <Pressable
      onPress={onPress}
      style={{
        right: 20,
        bottom: 170,
        position: "absolute",
        width: 60,
        height: 60,
        backgroundColor: "black",
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 0.5,
        borderColor: "white",
      }}
    >
      <IconSymbol name={name} size={30} color={"white"} />
    </Pressable>
  );
};
