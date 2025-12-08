import { Course } from "@/types/Course";
import React, { useMemo } from "react";
import { ScrollView, View } from "react-native";
import { CourseCard } from "./CourseCard";

type Item = {
  name: string;
  id: string;
  checked?: boolean;
} & Course;

export type CourseListProps = {
  selectMode?: boolean;
  onSelect?: (id: string, checked?: boolean) => void;
  items?: Item[];
};
const CourseListInner = (props: CourseListProps) => {
  const content = useMemo(() => {
    const items = props.items ?? [];
    return items.map((item) => (
      <CourseCard
        key={item.id}
        id={item.id}
        name={item.name}
        finalGrade={item.finalGrade}
        checked={item.checked}
        selectMode={props.selectMode}
        onPressId={props.onSelect}
        onChecked={props.onSelect}
      />
    ));
  }, [props.items, props.selectMode, props.onSelect]);

  return (
    <ScrollView
      style={{ flexGrow: 1 }}
      contentContainerStyle={{
        alignItems: "center",
        gap: 20,
      }}
    >
      {content}
      <View className="w-full h-40 " />
    </ScrollView>
  );
};

export const CourseList = React.memo(CourseListInner);
(CourseList as any).displayName = "CourseList";
