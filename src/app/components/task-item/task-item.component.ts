import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task, TaskStatus } from '../../models/task.model';

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-item.component.html',
  styleUrl: './task-item.component.css'
})
export class TaskItemComponent {
  @Input() task!: Task;
  @Output() deleted = new EventEmitter<string>();
  @Output() updated = new EventEmitter<Task>();
  @Output() selected = new EventEmitter<Task>();

  onDelete(): void {
    if (confirm('Are you sure you want to delete this task?')) {
      this.deleted.emit(this.task.id);
    }
  }

  onStatusChange(status: TaskStatus): void {
    this.updated.emit({ ...this.task, status });
  }

  onClick(): void {
    this.selected.emit(this.task);
  }

  getPriorityColor(): string {
    return {
      high: '#ef4444',
      medium: '#f59e0b',
      low: '#10b981'
    }[this.task.priority];
  }

  getStatusColor(): string {
    return {
      pending: '#6b7280',
      'in-progress': '#3b82f6',
      completed: '#10b981'
    }[this.task.status];
  }

  getStatusLabel(): string {
    return {
      pending: 'Pending',
      'in-progress': 'In Progress',
      completed: 'Completed'
    }[this.task.status];
  }

  isOverdue(): boolean {
    if (!this.task.dueDate || this.task.status === 'completed') return false;
    return new Date(this.task.dueDate) < new Date();
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }
}
