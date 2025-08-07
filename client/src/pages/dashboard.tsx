import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { format, parseISO, addDays, subDays } from "date-fns";
import { Calendar, Search, User, GraduationCap, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sidebar } from "../components/sidebar";
import { TaskCard } from "../components/task-card";
import { getCurrentDate } from "../lib/date-utils";
import type { Task } from "@shared/schema";

export default function Dashboard() {
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("pending");

  const { data: todayTasks = [], isLoading } = useQuery<Task[]>({
    queryKey: ["/api/tasks/date", currentDate],
  });

  const { data: allTasks = [] } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });

  const { data: stats } = useQuery({
    queryKey: ["/api/stats"],
  });

  // Filter tasks based on search and filters
  const filteredTasks = todayTasks.filter(task => {
    const matchesSearch = !searchQuery || 
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = !categoryFilter || categoryFilter === "all" || task.category === categoryFilter;
    
    // Handle status filtering: hide completed tasks by default, show all when "all" is selected
    const matchesStatus = statusFilter === "completed" ? task.completed : 
                         statusFilter === "pending" ? !task.completed :
                         statusFilter === "all" ? true : 
                         !task.completed; // Default: show only pending tasks

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const navigateDate = (direction: 'prev' | 'next') => {
    const current = parseISO(currentDate);
    const newDate = direction === 'prev' ? subDays(current, 1) : addDays(current, 1);
    setCurrentDate(format(newDate, 'yyyy-MM-dd'));
  };

  const completedToday = todayTasks.filter(task => task.completed).length;
  const totalToday = todayTasks.length;

  // Calculate current day number (from August 7, 2025)
  const startDate = parseISO("2025-08-07");
  const current = parseISO(currentDate);
  const daysDiff = Math.floor((current.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  const currentDay = Math.max(1, Math.min(40, daysDiff));

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="bg-blue-600 rounded-lg p-2">
                <GraduationCap className="text-white text-xl" size={24} />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">40-Day Placement Prep</h1>
                <p className="text-sm text-gray-500">Day {currentDay} of 40</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <Search className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Calendar className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="bg-blue-100">
                <User className="h-4 w-4 text-blue-600" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Sidebar />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Navigation Tabs */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="flex border-b border-gray-200">
                <button className="px-6 py-4 text-sm font-medium text-blue-600 border-b-2 border-blue-600 bg-blue-50">
                  <span className="mr-2">📋</span>Daily Tasks
                </button>
                <Link href="/calendar">
                  <button className="px-6 py-4 text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors">
                    <span className="mr-2">📅</span>Calendar View
                  </button>
                </Link>
                <Link href="/analytics">
                  <button className="px-6 py-4 text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors">
                    <span className="mr-2">📊</span>Analytics
                  </button>
                </Link>
              </div>

              {/* Search and Filter Bar */}
              <div className="p-6 border-b border-gray-200">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                      <Input
                        type="text"
                        placeholder="Search tasks..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                      <SelectTrigger className="w-48">
                        <SelectValue placeholder="All Categories" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        <SelectItem value="os">Operating Systems</SelectItem>
                        <SelectItem value="dbms">Database Management</SelectItem>
                        <SelectItem value="cn">Computer Networks</SelectItem>
                        <SelectItem value="oops">Object Oriented Programming</SelectItem>
                        <SelectItem value="dsa">Data Structures</SelectItem>
                        <SelectItem value="react">React Development</SelectItem>
                        <SelectItem value="sql">SQL</SelectItem>
                        <SelectItem value="node">Node.js</SelectItem>
                        <SelectItem value="system">System Design</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger className="w-32">
                        <SelectValue placeholder="Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pending Tasks</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                        <SelectItem value="all">All Status</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </div>

            {/* Daily Task List */}
            <div className="space-y-4">
              {/* Date Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigateDate('prev')}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {format(parseISO(currentDate), 'EEEE, MMMM d')}
                    </h2>
                    <p className="text-sm text-gray-500">
                      Day {currentDay} of 40 • {totalToday} tasks scheduled
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigateDate('next')}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                    {completedToday}/{totalToday} completed
                  </div>
                </div>
              </div>

              {/* Task Cards */}
              {isLoading ? (
                <div className="text-center py-8">
                  <div className="text-gray-500">Loading tasks...</div>
                </div>
              ) : filteredTasks.length === 0 ? (
                <div className="text-center py-8">
                  <div className="text-gray-500">
                    {todayTasks.length === 0 ? "No tasks scheduled for this day" : "No tasks match your filters"}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredTasks.map((task) => (
                    <TaskCard key={task.id} task={task} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6">
        <Button
          size="lg"
          className="rounded-full p-4 shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
        >
          <Plus className="h-6 w-6" />
        </Button>
      </div>
    </div>
  );
}
