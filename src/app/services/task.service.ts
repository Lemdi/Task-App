import { Injectable, signal } from '@angular/core';
import { Task, CreateTaskInput, UpdateTaskInput } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private readonly STORAGE_KEY = 'tasks';
  private tasks = signal<Task[]>([]);

  constructor() {
    this.loadTasks();
  }

  getTasks() {
    return this.tasks;
  }

  getTaskById(id: string): Task | undefined {
    return this.tasks().find(t => t.id === id);
  }

  createTask(input: CreateTaskInput): Task {
    const task: Task = {
      id: this.generateId(),
      title: input.title,
      description: input.description,
      status: 'pending',
      priority: input.priority,
      dueDate: input.dueDate,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    this.tasks.update(tasks => [task, ...tasks]);
    this.saveTasks();
    return task;
  }

  updateTask(id: string, input: UpdateTaskInput): Task | null {
    const index = this.tasks().findIndex(t => t.id === id);
    if (index === -1) return null;

    const updatedTask: Task = {
      ...this.tasks()[index],
      ...input,
      id: this.tasks()[index].id,
      createdAt: this.tasks()[index].createdAt,
      updatedAt: new Date().toISOString()
    };

    this.tasks.update(tasks => {
      const newTasks = [...tasks];
      newTasks[index] = updatedTask;
      return newTasks;
    });

    this.saveTasks();
    return updatedTask;
  }

  deleteTask(id: string): boolean {
    const index = this.tasks().findIndex(t => t.id === id);
    if (index === -1) return false;

    this.tasks.update(tasks => tasks.filter((_, i) => i !== index));
    this.saveTasks();
    return true;
  }

  private loadTasks(): void {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        this.tasks.set(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading tasks from localStorage:', error);
      this.tasks.set([]);
    }
  }

  private saveTasks(): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.tasks()));
    } catch (error) {
      console.error('Error saving tasks to localStorage:', error);
    }
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}
