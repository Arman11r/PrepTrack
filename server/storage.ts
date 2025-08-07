import { type Task, type InsertTask, type UpdateTask, type Category, type InsertCategory, type Progress, type InsertProgress } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Task operations
  getTasks(): Promise<Task[]>;
  getTasksByDate(date: string): Promise<Task[]>;
  getTask(id: string): Promise<Task | undefined>;
  createTask(task: InsertTask): Promise<Task>;
  updateTask(task: UpdateTask): Promise<Task | undefined>;
  
  // Category operations
  getCategories(): Promise<Category[]>;
  getCategory(id: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  updateCategoryProgress(categoryId: string, totalTasks: number, completedTasks: number): Promise<void>;
  
  // Progress operations
  getProgress(): Promise<Progress[]>;
  getProgressByDate(date: string): Promise<Progress | undefined>;
  createOrUpdateProgress(progress: InsertProgress): Promise<Progress>;
  
  // Stats
  getOverallStats(): Promise<{ totalTasks: number; completedTasks: number; currentStreak: number }>;
}

export class MemStorage implements IStorage {
  private tasks: Map<string, Task>;
  private categories: Map<string, Category>;
  private progress: Map<string, Progress>;

  constructor() {
    this.tasks = new Map();
    this.categories = new Map();
    this.progress = new Map();
    this.initializeData();
  }

  private initializeData() {
    // Initialize categories
    const categoryData = [
      { id: "os", name: "Operating Systems", color: "#9C27B0" },
      { id: "dbms", name: "Database Management", color: "#2196F3" },
      { id: "cn", name: "Computer Networks", color: "#00BCD4" },
      { id: "oops", name: "Object Oriented Programming", color: "#4CAF50" },
      { id: "dsa", name: "Data Structures & Algorithms", color: "#FF9800" },
      { id: "react", name: "React Development", color: "#E91E63" },
      { id: "sql", name: "SQL", color: "#795548" },
      { id: "node", name: "Node.js", color: "#43A047" },
      { id: "system", name: "System Design", color: "#607D8B" },
    ];

    categoryData.forEach(cat => {
      this.categories.set(cat.id, { ...cat, totalTasks: 0, completedTasks: 0 });
    });

    // Initialize tasks from the checklist data
    this.initializeTasks();
  }

  private initializeTasks() {
    const taskData = [
      // Week 1: August 7-13 (Days 1-7)
      { date: "2025-08-07", category: "os", title: "OS Basics (Processes, Threads, Scheduling)", estimatedTime: "45 min" },
      { date: "2025-08-07", category: "dbms", title: "DBMS Basics (ER, Relational Model, Keys)", estimatedTime: "40 min" },
      { date: "2025-08-07", category: "cn", title: "CN Basics (OSI, TCP/IP, IP Addressing)", estimatedTime: "35 min" },
      { date: "2025-08-07", category: "oops", title: "OOPs Basics (Classes, Objects, Inheritance)", estimatedTime: "30 min" },
      { date: "2025-08-07", category: "dsa", title: "Java DSA (Arrays, Strings, Sorting)", estimatedTime: "60 min" },
      { date: "2025-08-07", category: "react", title: "HTML/CSS Refresh", estimatedTime: "30 min" },
      { date: "2025-08-07", category: "sql", title: "SQL Basics (DDL, DML, Constraints)", estimatedTime: "40 min" },

      { date: "2025-08-08", category: "os", title: "OS Basics (Processes, Threads, Scheduling)", estimatedTime: "45 min" },
      { date: "2025-08-08", category: "dbms", title: "DBMS Basics (ER, Relational Model, Keys)", estimatedTime: "40 min" },
      { date: "2025-08-08", category: "cn", title: "CN Basics (OSI, TCP/IP, IP Addressing)", estimatedTime: "35 min" },
      { date: "2025-08-08", category: "oops", title: "OOPs Basics (Classes, Objects, Inheritance)", estimatedTime: "30 min" },
      { date: "2025-08-08", category: "dsa", title: "Java DSA (Arrays, Strings, Sorting)", estimatedTime: "60 min" },
      { date: "2025-08-08", category: "react", title: "HTML/CSS Refresh", estimatedTime: "30 min" },
      { date: "2025-08-08", category: "sql", title: "SQL Basics (DDL, DML, Constraints)", estimatedTime: "40 min" },

      { date: "2025-08-09", category: "os", title: "OS Basics (Processes, Threads, Scheduling)", estimatedTime: "45 min" },
      { date: "2025-08-09", category: "dbms", title: "DBMS Basics (ER, Relational Model, Keys)", estimatedTime: "40 min" },
      { date: "2025-08-09", category: "cn", title: "CN Basics (OSI, TCP/IP, IP Addressing)", estimatedTime: "35 min" },
      { date: "2025-08-09", category: "oops", title: "OOPs Basics (Classes, Objects, Inheritance)", estimatedTime: "30 min" },
      { date: "2025-08-09", category: "dsa", title: "Java DSA (Arrays, Strings, Sorting)", estimatedTime: "60 min" },
      { date: "2025-08-09", category: "react", title: "HTML/CSS Refresh", estimatedTime: "30 min" },
      { date: "2025-08-09", category: "sql", title: "SQL Basics (DDL, DML, Constraints)", estimatedTime: "40 min" },

      { date: "2025-08-10", category: "os", title: "OS Basics (Processes, Threads, Scheduling)", estimatedTime: "45 min" },
      { date: "2025-08-10", category: "dbms", title: "DBMS Basics (ER, Relational Model, Keys)", estimatedTime: "40 min" },
      { date: "2025-08-10", category: "cn", title: "CN Basics (OSI, TCP/IP, IP Addressing)", estimatedTime: "35 min" },
      { date: "2025-08-10", category: "oops", title: "OOPs Basics (Classes, Objects, Inheritance)", estimatedTime: "30 min" },
      { date: "2025-08-10", category: "dsa", title: "Java DSA (Arrays, Strings, Sorting)", estimatedTime: "60 min" },
      { date: "2025-08-10", category: "react", title: "HTML/CSS Refresh", estimatedTime: "30 min" },
      { date: "2025-08-10", category: "sql", title: "SQL Basics (DDL, DML, Constraints)", estimatedTime: "40 min" },

      { date: "2025-08-11", category: "os", title: "OS Basics (Processes, Threads, Scheduling)", estimatedTime: "45 min" },
      { date: "2025-08-11", category: "dbms", title: "DBMS Basics (ER, Relational Model, Keys)", estimatedTime: "40 min" },
      { date: "2025-08-11", category: "cn", title: "CN Basics (OSI, TCP/IP, IP Addressing)", estimatedTime: "35 min" },
      { date: "2025-08-11", category: "oops", title: "OOPs Basics (Classes, Objects, Inheritance)", estimatedTime: "30 min" },
      { date: "2025-08-11", category: "dsa", title: "Java DSA (Arrays, Strings, Sorting)", estimatedTime: "60 min" },
      { date: "2025-08-11", category: "react", title: "HTML/CSS Refresh", estimatedTime: "30 min" },
      { date: "2025-08-11", category: "sql", title: "SQL Basics (DDL, DML, Constraints)", estimatedTime: "40 min" },

      { date: "2025-08-12", category: "os", title: "OS Basics (Processes, Threads, Scheduling)", estimatedTime: "45 min" },
      { date: "2025-08-12", category: "dbms", title: "DBMS Basics (ER, Relational Model, Keys)", estimatedTime: "40 min" },
      { date: "2025-08-12", category: "cn", title: "CN Basics (OSI, TCP/IP, IP Addressing)", estimatedTime: "35 min" },
      { date: "2025-08-12", category: "oops", title: "OOPs Basics (Classes, Objects, Inheritance)", estimatedTime: "30 min" },
      { date: "2025-08-12", category: "dsa", title: "Java DSA (Arrays, Strings, Sorting)", estimatedTime: "60 min" },
      { date: "2025-08-12", category: "react", title: "HTML/CSS Refresh", estimatedTime: "30 min" },
      { date: "2025-08-12", category: "sql", title: "SQL Basics (DDL, DML, Constraints)", estimatedTime: "40 min" },

      { date: "2025-08-13", category: "os", title: "OS Basics (Processes, Threads, Scheduling)", estimatedTime: "45 min" },
      { date: "2025-08-13", category: "dbms", title: "DBMS Basics (ER, Relational Model, Keys)", estimatedTime: "40 min" },
      { date: "2025-08-13", category: "cn", title: "CN Basics (OSI, TCP/IP, IP Addressing)", estimatedTime: "35 min" },
      { date: "2025-08-13", category: "oops", title: "OOPs Basics (Classes, Objects, Inheritance)", estimatedTime: "30 min" },
      { date: "2025-08-13", category: "dsa", title: "Java DSA (Arrays, Strings, Sorting)", estimatedTime: "60 min" },
      { date: "2025-08-13", category: "react", title: "HTML/CSS Refresh", estimatedTime: "30 min" },
      { date: "2025-08-13", category: "sql", title: "SQL Basics (DDL, DML, Constraints)", estimatedTime: "40 min" },

      // Week 2: August 14-20 (Days 8-14)
      { date: "2025-08-14", category: "os", title: "OS (Deadlock, Memory Management)", estimatedTime: "50 min" },
      { date: "2025-08-14", category: "dbms", title: "DBMS (Normalization, Transactions, Indexing)", estimatedTime: "45 min" },
      { date: "2025-08-14", category: "cn", title: "CN (TCP vs UDP, Routing, HTTP/HTTPS)", estimatedTime: "40 min" },
      { date: "2025-08-14", category: "oops", title: "OOPs (Polymorphism, Abstraction, Interface)", estimatedTime: "35 min" },
      { date: "2025-08-14", category: "dsa", title: "Java DSA (LinkedList, Stack, Queue)", estimatedTime: "65 min" },
      { date: "2025-08-14", category: "react", title: "React Basics (JSX, Components, Props, State)", estimatedTime: "50 min" },
      { date: "2025-08-14", category: "sql", title: "SQL Joins, Aggregate Functions", estimatedTime: "45 min" },

      { date: "2025-08-15", category: "os", title: "OS (Deadlock, Memory Management)", estimatedTime: "50 min" },
      { date: "2025-08-15", category: "dbms", title: "DBMS (Normalization, Transactions, Indexing)", estimatedTime: "45 min" },
      { date: "2025-08-15", category: "cn", title: "CN (TCP vs UDP, Routing, HTTP/HTTPS)", estimatedTime: "40 min" },
      { date: "2025-08-15", category: "oops", title: "OOPs (Polymorphism, Abstraction, Interface)", estimatedTime: "35 min" },
      { date: "2025-08-15", category: "dsa", title: "Java DSA (LinkedList, Stack, Queue)", estimatedTime: "65 min" },
      { date: "2025-08-15", category: "react", title: "React Basics (JSX, Components, Props, State)", estimatedTime: "50 min" },
      { date: "2025-08-15", category: "sql", title: "SQL Joins, Aggregate Functions", estimatedTime: "45 min" },

      // Continue with remaining days...
      { date: "2025-08-21", category: "os", title: "OS/DBMS/CN Revision Notes", estimatedTime: "60 min" },
      { date: "2025-08-21", category: "dsa", title: "Java DSA (Recursion, Searching, HashMap)", estimatedTime: "70 min" },
      { date: "2025-08-21", category: "react", title: "React (Hooks, Routing) + Tailwind Intro", estimatedTime: "60 min" },
      { date: "2025-08-21", category: "node", title: "Node.js + Express Basics", estimatedTime: "55 min" },
      { date: "2025-08-21", category: "sql", title: "SQL Nested Queries", estimatedTime: "40 min" },
      { date: "2025-08-21", category: "react", title: "Mini Project (ToDo/Auth)", estimatedTime: "90 min" },

      // Final days
      { date: "2025-09-04", category: "os", title: "Final Revision (Core Subjects + SQL)", estimatedTime: "90 min" },
      { date: "2025-09-04", category: "dsa", title: "DSA Practice (Mixed Medium Level)", estimatedTime: "120 min" },
      { date: "2025-09-04", category: "system", title: "Mock Interviews (Pramp)", estimatedTime: "60 min" },
      { date: "2025-09-04", category: "react", title: "Full Stack Final Project Polish", estimatedTime: "120 min" },
      { date: "2025-09-04", category: "system", title: "LinkedIn/Job Portal Applications", estimatedTime: "45 min" },
    ];

    taskData.forEach(taskInfo => {
      const id = randomUUID();
      const task: Task = {
        id,
        date: taskInfo.date,
        category: taskInfo.category,
        title: taskInfo.title,
        description: `Study materials and practice exercises for ${taskInfo.title}`,
        estimatedTime: taskInfo.estimatedTime,
        completed: false,
        completedAt: null,
        notes: null,
      };
      this.tasks.set(id, task);
    });

    this.updateCategoryTotals();
  }

  private updateCategoryTotals() {
    const categoryTotals = new Map<string, { total: number; completed: number }>();
    
    for (const task of this.tasks.values()) {
      const current = categoryTotals.get(task.category) || { total: 0, completed: 0 };
      current.total++;
      if (task.completed) current.completed++;
      categoryTotals.set(task.category, current);
    }

    for (const [categoryId, counts] of categoryTotals) {
      const category = this.categories.get(categoryId);
      if (category) {
        category.totalTasks = counts.total;
        category.completedTasks = counts.completed;
      }
    }
  }

  async getTasks(): Promise<Task[]> {
    return Array.from(this.tasks.values()).sort((a, b) => a.date.localeCompare(b.date));
  }

  async getTasksByDate(date: string): Promise<Task[]> {
    return Array.from(this.tasks.values())
      .filter(task => task.date === date)
      .sort((a, b) => a.title.localeCompare(b.title));
  }

  async getTask(id: string): Promise<Task | undefined> {
    return this.tasks.get(id);
  }

  async createTask(taskData: InsertTask): Promise<Task> {
    const id = randomUUID();
    const task: Task = {
      ...taskData,
      id,
      completed: false,
      completedAt: null,
      notes: null,
    };
    this.tasks.set(id, task);
    this.updateCategoryTotals();
    return task;
  }

  async updateTask(updateData: UpdateTask): Promise<Task | undefined> {
    const task = this.tasks.get(updateData.id);
    if (!task) return undefined;

    const updatedTask: Task = {
      ...task,
      ...updateData,
      completedAt: updateData.completed ? new Date() : null,
    };
    
    this.tasks.set(updateData.id, updatedTask);
    this.updateCategoryTotals();
    return updatedTask;
  }

  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async getCategory(id: string): Promise<Category | undefined> {
    return this.categories.get(id);
  }

  async createCategory(categoryData: InsertCategory): Promise<Category> {
    const category: Category = {
      ...categoryData,
      totalTasks: 0,
      completedTasks: 0,
    };
    this.categories.set(categoryData.id, category);
    return category;
  }

  async updateCategoryProgress(categoryId: string, totalTasks: number, completedTasks: number): Promise<void> {
    const category = this.categories.get(categoryId);
    if (category) {
      category.totalTasks = totalTasks;
      category.completedTasks = completedTasks;
    }
  }

  async getProgress(): Promise<Progress[]> {
    return Array.from(this.progress.values()).sort((a, b) => a.date.localeCompare(b.date));
  }

  async getProgressByDate(date: string): Promise<Progress | undefined> {
    return Array.from(this.progress.values()).find(p => p.date === date);
  }

  async createOrUpdateProgress(progressData: InsertProgress): Promise<Progress> {
    const existing = Array.from(this.progress.values()).find(p => p.date === progressData.date);
    
    if (existing) {
      const updated: Progress = { ...existing, ...progressData };
      this.progress.set(existing.id, updated);
      return updated;
    } else {
      const id = randomUUID();
      const progress: Progress = { ...progressData, id };
      this.progress.set(id, progress);
      return progress;
    }
  }

  async getOverallStats(): Promise<{ totalTasks: number; completedTasks: number; currentStreak: number }> {
    const allTasks = Array.from(this.tasks.values());
    const totalTasks = allTasks.length;
    const completedTasks = allTasks.filter(task => task.completed).length;
    
    // Calculate streak (simplified - just count consecutive completed days from today backwards)
    const today = new Date().toISOString().split('T')[0];
    let currentStreak = 0;
    const dates = [...new Set(allTasks.map(task => task.date))].sort().reverse();
    
    for (const date of dates) {
      const dayTasks = allTasks.filter(task => task.date === date);
      const dayCompleted = dayTasks.every(task => task.completed);
      if (dayCompleted && dayTasks.length > 0) {
        currentStreak++;
      } else if (date <= today) {
        break;
      }
    }

    return { totalTasks, completedTasks, currentStreak };
  }
}

export const storage = new MemStorage();
