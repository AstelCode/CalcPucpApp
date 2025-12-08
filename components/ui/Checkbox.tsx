import { useThemeColor } from "@/hooks/use-theme-color";
import { useEffect, useRef, useState } from "react";
import { Animated, Pressable } from "react-native";

export type CheckboxProps = {
  size: number;
  checked?: boolean;
  onChecked?: (checked: boolean) => void;
};

export const Checkbox = (props: CheckboxProps) => {
  const primary = useThemeColor({}, "primary");

  // internal state (sync with props.checked si se provee)
  const [checked, setChecked] = useState<boolean>(!!props.checked);
  useEffect(() => {
    if (typeof props.checked === "boolean") {
      setChecked(props.checked);
    }
  }, [props.checked]);

  // animaciones
  const scale = useRef(new Animated.Value(1)).current;
  const fillOpacity = useRef(new Animated.Value(checked ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(fillOpacity, {
      toValue: checked ? 1 : 0,
      duration: 180,
      useNativeDriver: true,
    }).start();
  }, [checked, fillOpacity]);

  const animatePress = () => {
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 0.88,
        duration: 90,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 140,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const onPress = () => {
    const next = !checked;
    setChecked(next);
    if (props.onChecked) props?.onChecked(next);
    animatePress();
  };

  const size = props.size;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
    >
      <Animated.View
        style={{
          width: size,
          height: size,
          borderWidth: 1,
          borderColor: primary,
          borderRadius: 6,
          justifyContent: "center",
          alignItems: "center",
          transform: [{ scale }],
        }}
      >
        <Animated.View
          style={{
            width: size,
            height: size,
            backgroundColor: primary,
            borderRadius: 4,
            opacity: fillOpacity,
          }}
        />
      </Animated.View>
    </Pressable>
  );
};
