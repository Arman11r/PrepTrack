import type { Category } from "@shared/schema";

interface CategoryProgressProps {
  category: Category;
}

const categoryColors: Record<string, string> = {
  os: "#9C27B0",
  dbms: "#2196F3", 
  cn: "#00BCD4",
  oops: "#4CAF50",
  dsa: "#FF9800",
  react: "#E91E63",
  sql: "#795548",
  node: "#43A047",
  system: "#607D8B",
};

export function CategoryProgress({ category }: CategoryProgressProps) {
  const totalTasks = category.totalTasks || 0;
  const completedTasks = category.completedTasks || 0;
  const percentage = totalTasks > 0 
    ? Math.round((completedTasks / totalTasks) * 100) 
    : 0;
  
  const color = categoryColors[category.id] || "#6B7280";

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div 
            className="w-3 h-3 rounded-full" 
            style={{ backgroundColor: color }}
          />
          <span className="text-sm font-medium text-gray-700">{category.name}</span>
        </div>
        <span className="text-xs text-gray-500">
          {completedTasks}/{totalTasks}
        </span>
      </div>
      <div className="bg-gray-200 rounded-full h-2">
        <div 
          className="h-2 rounded-full transition-all duration-300 ease-in-out" 
          style={{ 
            width: `${percentage}%`,
            backgroundColor: color 
          }}
        />
      </div>
    </div>
  );
}
