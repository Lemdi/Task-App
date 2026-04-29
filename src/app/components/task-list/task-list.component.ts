import { Component, Output, EventEmitter, signal, computed, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task, TaskStatus, TaskPriority } from '../../models/task.model';
import { TaskItemComponent } from '../task-item/task-item.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, TaskItemComponent],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent {
  tasks = input<Task[]>([]);
  @Output() taskDeleted = new EventEmitter<string>();
  @Output() taskUpdated = new EventEmitter<Task>();
  @Output() taskSelected = new EventEmitter<Task>();

  filterStatus = signal<TaskStatus | 'all'>('all');
  filterPriority = signal<TaskPriority | 'all'>('all');
  sortBy = signal<'dueDate' | 'priority' | 'created'>('created');

  filteredTasks = computed(() => {
    let filtered = [...this.tasks()];

    if (this.filterStatus() !== 'all') {
      filtered = filtered.filter(t => t.status === this.filterStatus());
    }

    if (this.filterPriority() !== 'all') {
      filtered = filtered.filter(t => t.priority === this.filterPriority());
    }

    return this.sortTasks(filtered);
  });

  private sortTasks(tasks: Task[]): Task[] {
    const sortBy = this.sortBy();
    const sorted = [...tasks];

    if (sortBy === 'dueDate') {
      sorted.sort((a, b) => {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      });
    } else if (sortBy === 'priority') {
      const priorityOrder = { high: 0, medium: 1, low: 2 };
      sorted.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
    } else if (sortBy === 'created') {
      sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    return sorted;
  }

  onTaskDeleted(id: string): void {
    this.taskDeleted.emit(id);
  }

  onTaskUpdated(task: Task): void {
    this.taskUpdated.emit(task);
  }

  onTaskSelected(task: Task): void {
    this.taskSelected.emit(task);
  }

  setFilterStatus(status: TaskStatus | 'all'): void {
    this.filterStatus.set(status);
  }

  setFilterPriority(priority: TaskPriority | 'all'): void {
    this.filterPriority.set(priority);
  }

  setSortBy(sortBy: 'dueDate' | 'priority' | 'created'): void {
    this.sortBy.set(sortBy);
  }

  getPriorityColor(priority: TaskPriority): string {
    return {
      high: '#ef4444',
      medium: '#f59e0b',
      low: '#10b981'
    }[priority];
  }

  getStatusColor(status: TaskStatus): string {
    return {
      pending: '#6b7280',
      'in-progress': '#3b82f6',
      completed: '#10b981'
    }[status];
  }
}
