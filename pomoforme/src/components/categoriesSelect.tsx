"use client";
import { TaskCategory } from "@/api/taskCategories";
import CreatableSelect from "react-select/creatable";

export type TaskCategoryProps = {
  categories: TaskCategory[];
  selectedId: number | null;
  onSelect: (id: number) => void;
};

export function CategorySelect({
  categories,
  selectedId,
  onSelect,
}: TaskCategoryProps) {
  const options = categories.map(toOption);

  const selectedOption =
    selectedId == null
      ? null
      : (options.find((o) => o.value === selectedId) ?? null);
  return (
    <CreatableSelect
      instanceId="category-select"
      inputId="category-select-input"
      options={options}
      value={selectedOption}
      onChange={(opt) => {
        if (opt) onSelect(opt.value);
      }}
      onCreateOption={(inputValue) =>
        console.log(`pretend we created ${inputValue}`)
      }
    ></CreatableSelect>
  );
}

type SelectOption = {
  value: number;
  label: string;
};

function toOption(c: TaskCategory): SelectOption {
  return {
    value: c.id,
    label: c.name,
  };
}
