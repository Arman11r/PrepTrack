import { useQuery } from "@tanstack/react-query";
import { format, parseISO, subDays, startOfWeek, endOfWeek, eachDayOfInterval } from "date-fns";
import { TrendingUp, Target, Clock, Award, BarChart3, Calendar } from "lucide-react";
import { Link } from "wouter";
import { ProgressRing } from "../components/progress-ring";
import { getCurrentDate } from "../lib/date-utils";
import type { Task, Category } from "@shared/schema";

interface Stats {
  totalTasks: number;
  completedTasks: number;
  currentStreak: number;
}

export default function Analytics() {
  const { data: allTasks = [] } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });

  const { data: stats } = useQuery<Stats>({
    queryKey: ["/api/stats"],
  });

  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  // Calculate weekly progress
  const today = new Date();
  const weekStart = startOfWeek(today);
  const weekEnd = endOfWeek(today);
  const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd });

  const getWeeklyProgress = () => {
    return weekDays.map(day => {
      const dateString = format(day, 'yyyy-MM-dd');
      const dayTasks = allTasks.filter(task => task.date === dateString);
      const completed = dayTasks.filter(task => task.completed).length;
      return {
        date: dateString,
        day: format(day, 'EEE'),
        total: dayTasks.length,
        completed,
        percentage: dayTasks.length > 0 ? Math.round((completed / dayTasks.length) * 100) : 0
      };
    });
  };

  // Calculate category statistics
  const getCategoryStats = () => {
    return categories.map(category => {
      const categoryTasks = allTasks.filter(task => task.category === category.id);
      const completed = categoryTasks.filter(task => task.completed).length;
      const total = categoryTasks.length;
      const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
      
      return {
        ...category,
        tasksCount: total,
        completedCount: completed,
        percentage
      };
    }).sort((a, b) => b.percentage - a.percentage);
  };

  // Calculate recent activity
  const getRecentActivity = () => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = format(subDays(today, i), 'yyyy-MM-dd');
      const dayTasks = allTasks.filter(task => task.date === date);
      const completed = dayTasks.filter(task => task.completed).length;
      return {
        date,
        completed,
        total: dayTasks.length
      };
    }).reverse();

    return last7Days;
  };

  const weeklyProgress = getWeeklyProgress();
  const categoryStats = getCategoryStats();
  const recentActivity = getRecentActivity();
  const totalTasks = stats?.totalTasks || 0;
  const completedTasks = stats?.completedTasks || 0;
  const currentStreak = stats?.currentStreak || 0;
  const overallProgress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Calculate estimated completion date
  const remainingTasks = totalTasks - completedTasks;
  const avgTasksPerDay = recentActivity.reduce((sum, day) => sum + day.completed, 0) / 7;
  const estimatedDaysLeft = avgTasksPerDay > 0 ? Math.ceil(remainingTasks / avgTasksPerDay) : 0;

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Navigation */}
        <div className="mb-6 bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="flex border-b border-gray-200">
            <Link href="/">
              <button className="px-6 py-4 text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors">
                <span className="mr-2">📋</span>Daily Tasks
              </button>
            </Link>
            <Link href="/calendar">
              <button className="px-6 py-4 text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors">
                <span className="mr-2">📅</span>Calendar View
              </button>
            </Link>
            <button className="px-6 py-4 text-sm font-medium text-blue-600 border-b-2 border-blue-600 bg-blue-50">
              <span className="mr-2">📊</span>Analytics
            </button>
          </div>
        </div>
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-2">
            <BarChart3 className="h-8 w-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
          </div>
          <p className="text-gray-600">Track your placement preparation progress and performance</p>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Target className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Overall Progress</p>
                <p className="text-2xl font-bold text-gray-900">{overallProgress}%</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Award className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Current Streak</p>
                <p className="text-2xl font-bold text-gray-900">{currentStreak} days</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Clock className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Tasks Remaining</p>
                <p className="text-2xl font-bold text-gray-900">{remainingTasks}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Calendar className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Est. Days Left</p>
                <p className="text-2xl font-bold text-gray-900">{estimatedDaysLeft || '∞'}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Weekly Progress */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">This Week's Progress</h3>
            <div className="space-y-4">
              {weeklyProgress.map(day => (
                <div key={day.date} className="flex items-center space-x-4">
                  <div className="w-12 text-sm text-gray-600 font-medium">
                    {day.day}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-700">
                        {day.completed}/{day.total} tasks
                      </span>
                      <span className="text-sm font-medium text-gray-900">
                        {day.percentage}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full transition-all"
                        style={{ width: `${day.percentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Category Performance */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Category Performance</h3>
            <div className="space-y-4">
              {categoryStats.map(category => (
                <div key={category.id} className="flex items-center space-x-4">
                  <div 
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: category.color }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-900 truncate">
                        {category.name}
                      </span>
                      <span className="text-sm text-gray-600">
                        {category.completedCount}/{category.tasksCount}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="h-2 rounded-full transition-all"
                        style={{ 
                          width: `${category.percentage}%`,
                          backgroundColor: category.color 
                        }}
                      />
                    </div>
                  </div>
                  <div className="text-sm font-medium text-gray-900 w-12 text-right">
                    {category.percentage}%
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Progress Ring */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Overall Completion</h3>
            <div className="flex flex-col items-center">
              <ProgressRing percentage={overallProgress} size={160} />
              <div className="text-center mt-4">
                <p className="text-lg font-semibold text-gray-900">
                  {completedTasks} of {totalTasks} tasks completed
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  Keep up the great work!
                </p>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Recent Activity</h3>
            <div className="space-y-3">
              {recentActivity.map(day => (
                <div key={day.date} className="flex items-center justify-between py-2">
                  <div className="flex items-center space-x-3">
                    <TrendingUp className={`h-4 w-4 ${day.completed > 0 ? 'text-green-500' : 'text-gray-400'}`} />
                    <span className="text-sm text-gray-700">
                      {format(parseISO(day.date), 'MMM d')}
                    </span>
                  </div>
                  <div className="text-sm font-medium text-gray-900">
                    {day.completed} task{day.completed !== 1 ? 's' : ''} completed
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}