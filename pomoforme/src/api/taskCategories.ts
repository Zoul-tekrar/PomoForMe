export type TaskCategory = {
  id: number;
  name: string;
};

export async function getTaskCategories(): Promise<TaskCategory[]> {
  const res = await fetch("https://localhost:7183/api/task-categories");
  if (!res.ok) throw new Error("Failed to fetch cateogires");
  return await res.json();
}
