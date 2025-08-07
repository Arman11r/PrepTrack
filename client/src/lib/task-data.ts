// Task categories and their configurations
export const TASK_CATEGORIES = {
  os: { name: "Operating Systems", color: "#9C27B0" },
  dbms: { name: "Database Management", color: "#2196F3" },
  cn: { name: "Computer Networks", color: "#00BCD4" },
  oops: { name: "Object Oriented Programming", color: "#4CAF50" },
  dsa: { name: "Data Structures & Algorithms", color: "#FF9800" },
  react: { name: "React Development", color: "#E91E63" },
  sql: { name: "SQL", color: "#795548" },
  node: { name: "Node.js", color: "#43A047" },
  system: { name: "System Design", color: "#607D8B" },
} as const;

export const PLACEMENT_PREP_START_DATE = "2025-08-07";
export const PLACEMENT_PREP_END_DATE = "2025-09-15";
export const TOTAL_DAYS = 40;

export function getCategoryConfig(categoryId: string) {
  return TASK_CATEGORIES[categoryId as keyof typeof TASK_CATEGORIES] || {
    name: categoryId,
    color: "#6B7280"
  };
}
