import { Component, Output, EventEmitter, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CreateTaskInput, UpdateTaskInput, Task, TaskPriority } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.css'
})
export class TaskFormComponent implements OnInit {
  @Input() editingTask: Task | null = null;
  @Output() taskCreated = new EventEmitter<CreateTaskInput>();
  @Output() taskUpdated = new EventEmitter<UpdateTaskInput>();
  @Output() cancelled = new EventEmitter<void>();

  title = '';
  description = '';
  priority: TaskPriority = 'medium';
  dueDate = '';

  ngOnInit(): void {
    if (this.editingTask) {
      this.title = this.editingTask.title;
      this.description = this.editingTask.description;
      this.priority = this.editingTask.priority;
      this.dueDate = this.editingTask.dueDate || '';
    }
  }

  onSubmit(): void {
    if (!this.title.trim()) {
      alert('Please enter a title');
      return;
    }

    if (this.editingTask) {
      this.taskUpdated.emit({
        title: this.title,
        description: this.description,
        priority: this.priority,
        dueDate: this.dueDate || null
      });
    } else {
      this.taskCreated.emit({
        title: this.title,
        description: this.description,
        priority: this.priority,
        dueDate: this.dueDate || null
      });
    }

    this.resetForm();
  }

  onCancel(): void {
    this.resetForm();
    this.cancelled.emit();
  }

  private resetForm(): void {
    this.title = '';
    this.description = '';
    this.priority = 'medium';
    this.dueDate = '';
  }

  get submitButtonText(): string {
    return this.editingTask ? 'Update Task' : 'Create Task';
  }

  get formTitle(): string {
    return this.editingTask ? 'Edit Task' : 'New Task';
  }
}
