import { useQuery } from "@tanstack/react-query";
import { ProgressRing } from "./progress-ring";
import { CategoryProgress } from "./category-progress";
import { getCurrentDate } from "../lib/date-utils";
import type { Category, Task } from "@shared/schema";

interface Stats {
  totalTasks: number;
  completedTasks: number;
  currentStreak: number;
}

export function Sidebar() {
  const { data: stats } = useQuery<Stats>({
    queryKey: ["/api/stats"],
  });

  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const { data: todayTasks = [] } = useQuery<Task[]>({
    queryKey: ["/api/tasks/date", getCurrentDate()],
  });

  const totalTasks = stats?.totalTasks || 0;
  const completedTasks = stats?.completedTasks || 0;
  const currentStreak = stats?.currentStreak || 0;
  const percentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const daysLeft = 40 - Math.floor((new Date().getTime() - new Date("2025-08-07").getTime()) / (1000 * 60 * 60 * 24));

  const todayCompleted = todayTasks.filter((task: Task) => task.completed).length;
  const todayRemaining = todayTasks.length - todayCompleted;

  return (
    <div className="space-y-6">
      {/* Progress Overview Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Overall Progress</h3>
        <div className="flex justify-center mb-4">
          <ProgressRing percentage={percentage} />
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Completed Tasks</span>
            <span className="font-medium text-gray-900">{completedTasks}/{totalTasks}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Days Remaining</span>
            <span className="font-medium text-gray-900">{Math.max(0, daysLeft)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Current Streak</span>
            <span className="font-medium text-green-600">{currentStreak} days</span>
          </div>
        </div>
      </div>

      {/* Category Progress */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Category Progress</h3>
        <div className="space-y-4">
          {categories.map((category) => (
            <CategoryProgress key={category.id} category={category} />
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Today's Stats</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{todayCompleted}</div>
            <div className="text-xs text-gray-500">Completed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">{todayRemaining}</div>
            <div className="text-xs text-gray-500">Remaining</div>
          </div>
        </div>
      </div>
    </div>
  );
}