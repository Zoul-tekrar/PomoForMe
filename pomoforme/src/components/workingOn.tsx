"use client";
import { TaskCategory } from "@/api/taskCategories";
import CreatableSelect from "react-select/creatable";
import { CategorySelect, TaskCategoryProps } from "./categoriesSelect";

export function Category(props: TaskCategoryProps) {
  return <CategorySelect {...props}></CategorySelect>;
}
