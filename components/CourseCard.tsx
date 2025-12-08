import { useThemeColor } from "@/hooks/use-theme-color";
import { View } from "react-native";
import { Card, CardProps } from "./ui/Card";
import { Checkbox } from "./ui/Checkbox";
import { CircularProgress } from "./ui/CircularProgress";
import { ThemedText } from "./ui/theme/themed-text";

export type CourseCardProps = CardProps & {
  finalGrade?: number;
  name?: string;
  id: string;
  checked?: boolean;
  selectMode?: boolean;
  onPressId?: (id: string) => void;
  onChecked?: (id: string, checked: boolean) => void;
};

export const CourseCard = (props: CourseCardProps) => {
  const primary = useThemeColor({}, "primary");
  const primary0 = useThemeColor({}, "primary0");
  return (
    <Card
      className="w-[90%] h-24 rounded-[8px] flex-row"
      onPress={() => {
        if (props.selectMode) return;
        props.onPressId?.(props.id);
      }}
    >
      <View className="w-[90px] h-full items-center justify-center">
        {props.selectMode && (
          <Checkbox
            size={35}
            checked={props.checked}
            onChecked={(checked) => {
              if (props.onChecked) props.onChecked(props.id, checked);
            }}
          />
        )}
      </View>
      <View className="items-center justify-center flex-1 ">
        <ThemedText type="subtitle">{props.name || ""}</ThemedText>
      </View>
      <View className="w-[90px] h-full items-center justify-center">
        {!props.selectMode && (
          <CircularProgress
            value={props.finalGrade || 0}
            max={20}
            size={60}
            strokeWidth={4}
            color={primary}
            backgroundColor={primary0}
          />
        )}
      </View>
    </Card>
  );
};
