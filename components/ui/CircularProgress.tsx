import { useEffect, useRef } from "react";
import { Animated, View } from "react-native";
import Svg, { Circle } from "react-native-svg";
import { ThemedText } from "./theme/themed-text";

export const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export function CircularProgress({
  value = 0,
  max = 20,
  size = 64,
  strokeWidth = 7,
  color = "#4F46E5",
  backgroundColor = "#E5E7EB",
}: {
  value?: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  backgroundColor?: string;
}) {
  const progress = Math.max(0, Math.min(value, max)) / max;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const animated = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animated, {
      toValue: progress,
      duration: 600,
      useNativeDriver: false,
    }).start();
  }, [progress, animated]);

  const strokeDashoffset = Animated.multiply(
    Animated.subtract(1, animated),
    circumference
  );

  return (
    <View
      style={{
        width: size,
        height: size,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Svg width={size} height={size}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={backgroundColor}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <AnimatedCircle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>

      <View
        style={{
          position: "absolute",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ThemedText
          style={{ fontSize: 20, fontWeight: "400" }}
        >{`${Math.round(value)}`}</ThemedText>
      </View>
    </View>
  );
}
