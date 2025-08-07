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

      // Days 16-20: August 16-20 
      { date: "2025-08-16", category: "os", title: "OS (Deadlock, Memory Management)", estimatedTime: "50 min" },
      { date: "2025-08-16", category: "dbms", title: "DBMS (Normalization, Transactions, Indexing)", estimatedTime: "45 min" },
      { date: "2025-08-16", category: "cn", title: "CN (TCP vs UDP, Routing, HTTP/HTTPS)", estimatedTime: "40 min" },
      { date: "2025-08-16", category: "oops", title: "OOPs (Polymorphism, Abstraction, Interface)", estimatedTime: "35 min" },
      { date: "2025-08-16", category: "dsa", title: "Java DSA (LinkedList, Stack, Queue)", estimatedTime: "65 min" },
      { date: "2025-08-16", category: "react", title: "React Basics (JSX, Components, Props, State)", estimatedTime: "50 min" },
      { date: "2025-08-16", category: "sql", title: "SQL Joins, Aggregate Functions", estimatedTime: "45 min" },

      { date: "2025-08-17", category: "os", title: "OS (Deadlock, Memory Management)", estimatedTime: "50 min" },
      { date: "2025-08-17", category: "dbms", title: "DBMS (Normalization, Transactions, Indexing)", estimatedTime: "45 min" },
      { date: "2025-08-17", category: "cn", title: "CN (TCP vs UDP, Routing, HTTP/HTTPS)", estimatedTime: "40 min" },
      { date: "2025-08-17", category: "oops", title: "OOPs (Polymorphism, Abstraction, Interface)", estimatedTime: "35 min" },
      { date: "2025-08-17", category: "dsa", title: "Java DSA (LinkedList, Stack, Queue)", estimatedTime: "65 min" },
      { date: "2025-08-17", category: "react", title: "React Basics (JSX, Components, Props, State)", estimatedTime: "50 min" },
      { date: "2025-08-17", category: "sql", title: "SQL Joins, Aggregate Functions", estimatedTime: "45 min" },

      { date: "2025-08-18", category: "os", title: "OS (File Systems, Virtual Memory)", estimatedTime: "55 min" },
      { date: "2025-08-18", category: "dbms", title: "DBMS (ACID Properties, Concurrency Control)", estimatedTime: "50 min" },
      { date: "2025-08-18", category: "cn", title: "CN (Network Security, DNS, DHCP)", estimatedTime: "45 min" },
      { date: "2025-08-18", category: "oops", title: "OOPs (Exception Handling, Packages)", estimatedTime: "40 min" },
      { date: "2025-08-18", category: "dsa", title: "Java DSA (Trees, Binary Search Tree)", estimatedTime: "70 min" },
      { date: "2025-08-18", category: "react", title: "React (Events, Forms, State Management)", estimatedTime: "55 min" },
      { date: "2025-08-18", category: "sql", title: "SQL Subqueries, Views", estimatedTime: "50 min" },

      { date: "2025-08-19", category: "os", title: "OS (File Systems, Virtual Memory)", estimatedTime: "55 min" },
      { date: "2025-08-19", category: "dbms", title: "DBMS (ACID Properties, Concurrency Control)", estimatedTime: "50 min" },
      { date: "2025-08-19", category: "cn", title: "CN (Network Security, DNS, DHCP)", estimatedTime: "45 min" },
      { date: "2025-08-19", category: "oops", title: "OOPs (Exception Handling, Packages)", estimatedTime: "40 min" },
      { date: "2025-08-19", category: "dsa", title: "Java DSA (Trees, Binary Search Tree)", estimatedTime: "70 min" },
      { date: "2025-08-19", category: "react", title: "React (Events, Forms, State Management)", estimatedTime: "55 min" },
      { date: "2025-08-19", category: "sql", title: "SQL Subqueries, Views", estimatedTime: "50 min" },

      { date: "2025-08-20", category: "os", title: "OS (System Calls, I/O Management)", estimatedTime: "50 min" },
      { date: "2025-08-20", category: "dbms", title: "DBMS (Recovery, Backup Strategies)", estimatedTime: "45 min" },
      { date: "2025-08-20", category: "cn", title: "CN (Email Protocols, FTP, SNMP)", estimatedTime: "40 min" },
      { date: "2025-08-20", category: "oops", title: "OOPs (Java Collections Framework)", estimatedTime: "45 min" },
      { date: "2025-08-20", category: "dsa", title: "Java DSA (Tree Traversals, AVL Trees)", estimatedTime: "75 min" },
      { date: "2025-08-20", category: "react", title: "React (Lifecycle Methods, Hooks)", estimatedTime: "60 min" },
      { date: "2025-08-20", category: "sql", title: "SQL Stored Procedures, Functions", estimatedTime: "55 min" },

      // Week 3: August 21-27 (Days 15-21)
      { date: "2025-08-21", category: "os", title: "OS/DBMS/CN Revision Notes", estimatedTime: "60 min" },
      { date: "2025-08-21", category: "dsa", title: "Java DSA (Recursion, Searching, HashMap)", estimatedTime: "70 min" },
      { date: "2025-08-21", category: "react", title: "React (Hooks, Routing) + Tailwind Intro", estimatedTime: "60 min" },
      { date: "2025-08-21", category: "node", title: "Node.js + Express Basics", estimatedTime: "55 min" },
      { date: "2025-08-21", category: "sql", title: "SQL Nested Queries", estimatedTime: "40 min" },

      { date: "2025-08-22", category: "os", title: "OS Advanced Topics (Synchronization)", estimatedTime: "55 min" },
      { date: "2025-08-22", category: "dbms", title: "DBMS Advanced (Query Optimization)", estimatedTime: "50 min" },
      { date: "2025-08-22", category: "cn", title: "CN (Wireless Networks, Mobile IP)", estimatedTime: "45 min" },
      { date: "2025-08-22", category: "dsa", title: "Java DSA (Graph Basics, BFS, DFS)", estimatedTime: "75 min" },
      { date: "2025-08-22", category: "react", title: "React (Context API, useEffect)", estimatedTime: "60 min" },
      { date: "2025-08-22", category: "node", title: "Node.js (Middleware, Routing)", estimatedTime: "55 min" },
      { date: "2025-08-22", category: "sql", title: "SQL Performance Optimization", estimatedTime: "50 min" },

      { date: "2025-08-23", category: "os", title: "OS Practice Questions", estimatedTime: "60 min" },
      { date: "2025-08-23", category: "dbms", title: "DBMS Practice Questions", estimatedTime: "55 min" },
      { date: "2025-08-23", category: "cn", title: "CN Practice Questions", estimatedTime: "50 min" },
      { date: "2025-08-23", category: "dsa", title: "Java DSA (Dynamic Programming Basics)", estimatedTime: "80 min" },
      { date: "2025-08-23", category: "react", title: "React Mini Project Setup", estimatedTime: "65 min" },
      { date: "2025-08-23", category: "node", title: "Node.js (Database Integration)", estimatedTime: "60 min" },
      { date: "2025-08-23", category: "sql", title: "SQL Complex Queries Practice", estimatedTime: "55 min" },

      { date: "2025-08-24", category: "system", title: "System Design Basics (Scalability, Load Balancing)", estimatedTime: "60 min" },
      { date: "2025-08-24", category: "dsa", title: "Java DSA (Greedy Algorithms)", estimatedTime: "75 min" },
      { date: "2025-08-24", category: "react", title: "React (State Management with Redux)", estimatedTime: "70 min" },
      { date: "2025-08-24", category: "node", title: "Node.js (Authentication, JWT)", estimatedTime: "65 min" },
      { date: "2025-08-24", category: "sql", title: "SQL Advanced Topics", estimatedTime: "50 min" },

      { date: "2025-08-25", category: "system", title: "System Design (Database Design, CAP Theorem)", estimatedTime: "65 min" },
      { date: "2025-08-25", category: "dsa", title: "Java DSA (Backtracking)", estimatedTime: "80 min" },
      { date: "2025-08-25", category: "react", title: "React (Testing, Performance)", estimatedTime: "65 min" },
      { date: "2025-08-25", category: "node", title: "Node.js (RESTful APIs, Error Handling)", estimatedTime: "60 min" },
      { date: "2025-08-25", category: "sql", title: "SQL Case Studies", estimatedTime: "45 min" },

      { date: "2025-08-26", category: "system", title: "System Design (Microservices, API Gateway)", estimatedTime: "70 min" },
      { date: "2025-08-26", category: "dsa", title: "Java DSA (Graph Algorithms - Dijkstra, Kruskal)", estimatedTime: "85 min" },
      { date: "2025-08-26", category: "react", title: "React Full Stack Project", estimatedTime: "90 min" },
      { date: "2025-08-26", category: "node", title: "Node.js (Deployment, Environment Config)", estimatedTime: "55 min" },

      { date: "2025-08-27", category: "system", title: "System Design (Caching, CDN)", estimatedTime: "65 min" },
      { date: "2025-08-27", category: "dsa", title: "Java DSA (String Algorithms)", estimatedTime: "70 min" },
      { date: "2025-08-27", category: "react", title: "React Project Completion", estimatedTime: "85 min" },
      { date: "2025-08-27", category: "node", title: "Node.js Project Integration", estimatedTime: "75 min" },

      // Week 4: August 28 - September 3 (Days 22-28)
      { date: "2025-08-28", category: "system", title: "System Design Case Studies", estimatedTime: "75 min" },
      { date: "2025-08-28", category: "dsa", title: "Java DSA Mock Interview Problems", estimatedTime: "90 min" },
      { date: "2025-08-28", category: "react", title: "React Advanced Patterns", estimatedTime: "70 min" },
      { date: "2025-08-28", category: "node", title: "Node.js Performance Optimization", estimatedTime: "60 min" },

      { date: "2025-08-29", category: "system", title: "System Design (Message Queues, Event Driven)", estimatedTime: "70 min" },
      { date: "2025-08-29", category: "dsa", title: "Java DSA (Bit Manipulation)", estimatedTime: "65 min" },
      { date: "2025-08-29", category: "react", title: "React (Next.js Basics)", estimatedTime: "75 min" },
      { date: "2025-08-29", category: "node", title: "Node.js (Socket.io, Real-time)", estimatedTime: "70 min" },

      { date: "2025-08-30", category: "system", title: "System Design Mock Interview", estimatedTime: "80 min" },
      { date: "2025-08-30", category: "dsa", title: "Java DSA (Trie, Segment Trees)", estimatedTime: "85 min" },
      { date: "2025-08-30", category: "react", title: "React Performance Optimization", estimatedTime: "65 min" },
      { date: "2025-08-30", category: "node", title: "Node.js (Microservices with Express)", estimatedTime: "75 min" },

      { date: "2025-08-31", category: "system", title: "System Design Revision", estimatedTime: "70 min" },
      { date: "2025-08-31", category: "dsa", title: "Java DSA Contest Problems", estimatedTime: "90 min" },
      { date: "2025-08-31", category: "react", title: "React (Server-side Rendering)", estimatedTime: "80 min" },
      { date: "2025-08-31", category: "node", title: "Node.js Full Stack Project", estimatedTime: "85 min" },

      { date: "2025-09-01", category: "os", title: "OS Final Revision", estimatedTime: "60 min" },
      { date: "2025-09-01", category: "dbms", title: "DBMS Final Revision", estimatedTime: "55 min" },
      { date: "2025-09-01", category: "cn", title: "CN Final Revision", estimatedTime: "50 min" },
      { date: "2025-09-01", category: "dsa", title: "Java DSA Final Practice", estimatedTime: "75 min" },

      { date: "2025-09-02", category: "oops", title: "OOPs Final Revision", estimatedTime: "45 min" },
      { date: "2025-09-02", category: "system", title: "System Design Final Revision", estimatedTime: "75 min" },
      { date: "2025-09-02", category: "react", title: "React Final Project Review", estimatedTime: "70 min" },
      { date: "2025-09-02", category: "node", title: "Node.js Final Project Review", estimatedTime: "65 min" },

      { date: "2025-09-03", category: "sql", title: "SQL Final Revision", estimatedTime: "50 min" },
      { date: "2025-09-03", category: "dsa", title: "Java DSA Last Minute Practice", estimatedTime: "80 min" },
      { date: "2025-09-03", category: "react", title: "React + Node.js Integration", estimatedTime: "85 min" },

      // Week 5: September 4-10 (Days 29-35)
      { date: "2025-09-04", category: "os", title: "OS Mock Test", estimatedTime: "45 min" },
      { date: "2025-09-04", category: "dbms", title: "DBMS Mock Test", estimatedTime: "45 min" },
      { date: "2025-09-04", category: "cn", title: "CN Mock Test", estimatedTime: "40 min" },
      { date: "2025-09-04", category: "dsa", title: "Java DSA Mock Test", estimatedTime: "60 min" },
      { date: "2025-09-04", category: "system", title: "System Design Mock Interview", estimatedTime: "60 min" },

      { date: "2025-09-05", category: "oops", title: "OOPs Mock Test", estimatedTime: "40 min" },
      { date: "2025-09-05", category: "sql", title: "SQL Mock Test", estimatedTime: "40 min" },
      { date: "2025-09-05", category: "react", title: "React Technical Interview Prep", estimatedTime: "60 min" },
      { date: "2025-09-05", category: "node", title: "Node.js Technical Interview Prep", estimatedTime: "55 min" },
      { date: "2025-09-05", category: "dsa", title: "Java DSA Interview Questions", estimatedTime: "70 min" },

      { date: "2025-09-06", category: "system", title: "System Design Case Study Practice", estimatedTime: "75 min" },
      { date: "2025-09-06", category: "dsa", title: "Java DSA Hard Problems", estimatedTime: "85 min" },
      { date: "2025-09-06", category: "react", title: "React Portfolio Project", estimatedTime: "90 min" },
      { date: "2025-09-06", category: "node", title: "Node.js API Project", estimatedTime: "80 min" },

      { date: "2025-09-07", category: "os", title: "OS Interview Questions", estimatedTime: "50 min" },
      { date: "2025-09-07", category: "dbms", title: "DBMS Interview Questions", estimatedTime: "50 min" },
      { date: "2025-09-07", category: "cn", title: "CN Interview Questions", estimatedTime: "45 min" },
      { date: "2025-09-07", category: "dsa", title: "Java DSA Company-wise Questions", estimatedTime: "80 min" },

      { date: "2025-09-08", category: "system", title: "System Design Interview Simulation", estimatedTime: "90 min" },
      { date: "2025-09-08", category: "react", title: "React Code Review Session", estimatedTime: "60 min" },
      { date: "2025-09-08", category: "node", title: "Node.js Code Review Session", estimatedTime: "55 min" },
      { date: "2025-09-08", category: "dsa", title: "Java DSA Speed Coding", estimatedTime: "70 min" },

      { date: "2025-09-09", category: "oops", title: "OOPs Interview Scenarios", estimatedTime: "45 min" },
      { date: "2025-09-09", category: "sql", title: "SQL Interview Questions", estimatedTime: "50 min" },
      { date: "2025-09-09", category: "system", title: "System Design Trade-offs", estimatedTime: "70 min" },
      { date: "2025-09-09", category: "dsa", title: "Java DSA Optimization Techniques", estimatedTime: "75 min" },

      { date: "2025-09-10", category: "system", title: "System Design Final Mock", estimatedTime: "85 min" },
      { date: "2025-09-10", category: "dsa", title: "Java DSA Final Challenge", estimatedTime: "90 min" },
      { date: "2025-09-10", category: "react", title: "React Final Assessment", estimatedTime: "75 min" },
      { date: "2025-09-10", category: "node", title: "Node.js Final Assessment", estimatedTime: "70 min" },

      // Week 6: September 11-15 (Days 36-40) - Final Sprint
      { date: "2025-09-11", category: "os", title: "OS Quick Revision + Key Points", estimatedTime: "40 min" },
      { date: "2025-09-11", category: "dbms", title: "DBMS Quick Revision + Key Points", estimatedTime: "40 min" },
      { date: "2025-09-11", category: "cn", title: "CN Quick Revision + Key Points", estimatedTime: "35 min" },
      { date: "2025-09-11", category: "dsa", title: "Java DSA Important Patterns Review", estimatedTime: "60 min" },
      { date: "2025-09-11", category: "system", title: "System Design Cheat Sheet", estimatedTime: "45 min" },

      { date: "2025-09-12", category: "oops", title: "OOPs Quick Revision + Examples", estimatedTime: "35 min" },
      { date: "2025-09-12", category: "sql", title: "SQL Important Queries Review", estimatedTime: "40 min" },
      { date: "2025-09-12", category: "react", title: "React Key Concepts Summary", estimatedTime: "50 min" },
      { date: "2025-09-12", category: "node", title: "Node.js Key Concepts Summary", estimatedTime: "45 min" },
      { date: "2025-09-12", category: "dsa", title: "Java DSA Most Asked Questions", estimatedTime: "65 min" },

      { date: "2025-09-13", category: "system", title: "System Design Popular Systems", estimatedTime: "60 min" },
      { date: "2025-09-13", category: "dsa", title: "Java DSA Time/Space Complexity Review", estimatedTime: "55 min" },
      { date: "2025-09-13", category: "react", title: "React Best Practices & Tips", estimatedTime: "45 min" },
      { date: "2025-09-13", category: "node", title: "Node.js Best Practices & Tips", estimatedTime: "40 min" },
      { date: "2025-09-13", category: "sql", title: "SQL Optimization Tips", estimatedTime: "35 min" },

      { date: "2025-09-14", category: "os", title: "OS Last-Minute Questions", estimatedTime: "30 min" },
      { date: "2025-09-14", category: "dbms", title: "DBMS Last-Minute Questions", estimatedTime: "30 min" },
      { date: "2025-09-14", category: "cn", title: "CN Last-Minute Questions", estimatedTime: "25 min" },
      { date: "2025-09-14", category: "oops", title: "OOPs Last-Minute Questions", estimatedTime: "25 min" },
      { date: "2025-09-14", category: "dsa", title: "Java DSA Final Brush-up", estimatedTime: "45 min" },
      { date: "2025-09-14", category: "system", title: "System Design Final Tips", estimatedTime: "40 min" },

      { date: "2025-09-15", category: "dsa", title: "Java DSA Confidence Builder", estimatedTime: "30 min" },
      { date: "2025-09-15", category: "system", title: "System Design Confidence Builder", estimatedTime: "30 min" },
      { date: "2025-09-15", category: "react", title: "React Confidence Builder", estimatedTime: "25 min" },
      { date: "2025-09-15", category: "node", title: "Node.js Confidence Builder", estimatedTime: "25 min" },
      { date: "2025-09-15", category: "sql", title: "All Topics Final Confidence Check", estimatedTime: "20 min" },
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
