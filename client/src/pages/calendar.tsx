import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { format, parseISO, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, isToday } from "date-fns";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { getCurrentDate } from "../lib/date-utils";
import { Link } from "wouter";
import type { Task } from "@shared/schema";

export default function CalendarView() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const { data: allTasks = [] } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });

  const { data: selectedDateTasks = [] } = useQuery<Task[]>({
    queryKey: ["/api/tasks/date", selectedDate],
    enabled: !!selectedDate,
  });

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const monthDays = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(currentMonth.getMonth() + (direction === 'next' ? 1 : -1));
    setCurrentMonth(newMonth);
  };

  const getTasksForDate = (date: Date) => {
    const dateString = format(date, 'yyyy-MM-dd');
    return allTasks.filter(task => task.date === dateString);
  };

  const getCompletionRate = (tasks: Task[]) => {
    if (tasks.length === 0) return 0;
    const completed = tasks.filter(task => task.completed).length;
    return Math.round((completed / tasks.length) * 100);
  };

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
            <button className="px-6 py-4 text-sm font-medium text-blue-600 border-b-2 border-blue-600 bg-blue-50">
              <span className="mr-2">📅</span>Calendar View
            </button>
            <Link href="/analytics">
              <button className="px-6 py-4 text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors">
                <span className="mr-2">📊</span>Analytics
              </button>
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Calendar */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              {/* Calendar Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <div className="flex items-center space-x-4">
                  <CalendarIcon className="h-6 w-6 text-blue-600" />
                  <h1 className="text-2xl font-bold text-gray-900">
                    {format(currentMonth, 'MMMM yyyy')}
                  </h1>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigateMonth('prev')}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentMonth(new Date())}
                  >
                    Today
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigateMonth('next')}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Calendar Grid */}
              <div className="p-6">
                {/* Day Headers */}
                <div className="grid grid-cols-7 gap-2 mb-4">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
                      {day}
                    </div>
                  ))}
                </div>

                {/* Calendar Days */}
                <div className="grid grid-cols-7 gap-2">
                  {monthDays.map(day => {
                    const tasks = getTasksForDate(day);
                    const completionRate = getCompletionRate(tasks);
                    const dateString = format(day, 'yyyy-MM-dd');
                    const isSelected = selectedDate === dateString;
                    const isCurrent = isToday(day);

                    return (
                      <div
                        key={day.toISOString()}
                        className={`
                          relative p-2 min-h-[80px] border border-gray-200 rounded-lg cursor-pointer transition-all
                          ${isCurrent ? 'border-blue-500 bg-blue-50' : 'hover:bg-gray-50'}
                          ${isSelected ? 'ring-2 ring-blue-500 bg-blue-50' : ''}
                          ${!isSameMonth(day, currentMonth) ? 'opacity-50' : ''}
                        `}
                        onClick={() => setSelectedDate(dateString)}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className={`text-sm font-medium ${isCurrent ? 'text-blue-600' : 'text-gray-700'}`}>
                            {format(day, 'd')}
                          </span>
                          {tasks.length > 0 && (
                            <Badge 
                              variant={completionRate === 100 ? "default" : "secondary"}
                              className="text-xs px-1"
                            >
                              {tasks.filter(t => t.completed).length}/{tasks.length}
                            </Badge>
                          )}
                        </div>
                        
                        {tasks.length > 0 && (
                          <div className="space-y-1">
                            <div className="w-full bg-gray-200 rounded-full h-1">
                              <div 
                                className="bg-green-500 h-1 rounded-full transition-all"
                                style={{ width: `${completionRate}%` }}
                              />
                            </div>
                            <div className="text-xs text-gray-500">
                              {tasks.length} task{tasks.length !== 1 ? 's' : ''}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Side Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                {selectedDate ? format(parseISO(selectedDate), 'MMMM d, yyyy') : 'Select a date'}
              </h3>
              
              {selectedDate && selectedDateTasks.length > 0 ? (
                <div className="space-y-3">
                  {selectedDateTasks.map(task => (
                    <div key={task.id} className="p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center space-x-2 mb-1">
                        <div className={`w-2 h-2 rounded-full ${task.completed ? 'bg-green-500' : 'bg-gray-300'}`} />
                        <span className="text-sm font-medium text-gray-900 truncate">
                          {task.title}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500">
                        {task.estimatedTime}
                      </div>
                    </div>
                  ))}
                </div>
              ) : selectedDate ? (
                <p className="text-sm text-gray-500">No tasks scheduled for this day.</p>
              ) : (
                <p className="text-sm text-gray-500">Click on a date to view tasks.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}