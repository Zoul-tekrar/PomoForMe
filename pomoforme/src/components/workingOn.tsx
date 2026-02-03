"use client";
import { TaskCategory } from "@/api/taskCategories";
import CreatableSelect from "react-select/creatable";
import { CategorySelect, TaskCategoryProps } from "./categoriesSelect";

export function WorkingOn(props: TaskCategoryProps) {
  return (
    <div className="row mt-3">
      <h3 className="text-light text-center">Working On</h3>
      <CategorySelect {...props}></CategorySelect>
    </div>
  );
}
