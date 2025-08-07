import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { formatDistanceToNow } from "date-fns";
import { StickyNote, ExternalLink, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Task } from "@shared/schema";

interface TaskCardProps {
  task: Task;
}

const categoryColors: Record<string, string> = {
  os: "bg-purple-600",
  dbms: "bg-blue-600", 
  cn: "bg-cyan-600",
  oops: "bg-green-600",
  dsa: "bg-orange-600",
  react: "bg-pink-600",
  sql: "bg-amber-700",
  node: "bg-green-700",
  system: "bg-slate-600",
};

const categoryNames: Record<string, string> = {
  os: "OS",
  dbms: "DBMS",
  cn: "Networks",
  oops: "OOPs",
  dsa: "DSA",
  react: "React",
  sql: "SQL", 
  node: "Node.js",
  system: "System Design",
};

export function TaskCard({ task }: TaskCardProps) {
  const [isUpdating, setIsUpdating] = useState(false);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const updateTaskMutation = useMutation({
    mutationFn: async (updates: { completed: boolean; notes?: string }) => {
      const response = await apiRequest("PATCH", `/api/tasks/${task.id}`, updates);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      toast({
        title: task.completed ? "Task marked as incomplete" : "Task completed!",
        description: task.completed ? "Task has been unmarked" : "Great job on completing this task!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update task. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleToggleComplete = async (checked: boolean) => {
    setIsUpdating(true);
    await updateTaskMutation.mutateAsync({ completed: checked });
    setIsUpdating(false);
  };

  const categoryColor = categoryColors[task.category] || "bg-gray-600";
  const categoryName = categoryNames[task.category] || task.category;

  return (
    <div className={`bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow ${!task.completed && task.estimatedTime === "45 min" ? "border-l-4 border-l-orange-400" : ""}`}>
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0 mt-1">
          <Checkbox
            checked={task.completed || false}
            onCheckedChange={handleToggleComplete}
            disabled={isUpdating}
            className="w-5 h-5"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-3 mb-2">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-white ${categoryColor}`}>
              {categoryName}
            </span>
            <span className="text-sm text-gray-500">{task.estimatedTime}</span>
            {!task.completed && task.estimatedTime === "45 min" && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                Due Soon
              </span>
            )}
          </div>
          <h4 className={`text-lg font-medium text-gray-900 ${task.completed ? "line-through" : ""}`}>
            {task.title}
          </h4>
          {task.description && (
            <p className="text-sm text-gray-600 mt-1">
              {task.description}
            </p>
          )}
          <div className="flex items-center space-x-4 mt-3">
            <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-800 p-0 h-auto">
              <ExternalLink className="h-4 w-4 mr-1" />
              View Details
            </Button>
            <Button variant="ghost" size="sm" className="text-gray-500 hover:text-gray-700 p-0 h-auto">
              <StickyNote className="h-4 w-4 mr-1" />
              Add Notes
            </Button>
            {task.completed && task.completedAt && (
              <span className="text-xs text-green-600 font-medium">
                <CheckCircle className="h-3 w-3 mr-1 inline" />
                Completed {formatDistanceToNow(new Date(task.completedAt), { addSuffix: true })}
              </span>
            )}
            {!task.completed && (
              <Button 
                size="sm" 
                className="bg-blue-600 hover:bg-blue-700 text-white transition-colors"
                onClick={() => handleToggleComplete(true)}
                disabled={isUpdating}
              >
                Start Task
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}