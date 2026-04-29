import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from './services/task.service';
import { Task, CreateTaskInput, UpdateTaskInput } from './models/task.model';
import { TaskListComponent } from './components/task-list/task-list.component';
import { TaskFormComponent } from './components/task-form/task-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, TaskListComponent, TaskFormComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  taskService = inject(TaskService);
  tasks$ = this.taskService.getTasks;
  showForm = signal(false);
  editingTask = signal<Task | null>(null);

  onTaskCreated(input: CreateTaskInput): void {
    this.taskService.createTask(input);
    this.showForm.set(false);
  }

  onTaskUpdated(input: UpdateTaskInput): void {
    const task = this.editingTask();
    if (task) {
      this.taskService.updateTask(task.id, input);
      this.editingTask.set(null);
      this.showForm.set(false);
    }
  }

  onTaskDeleted(id: string): void {
    this.taskService.deleteTask(id);
  }

  onTaskSelected(task: Task): void {
    this.editingTask.set(task);
    this.showForm.set(true);
  }

  onFormCancelled(): void {
    this.editingTask.set(null);
    this.showForm.set(false);
  }

  toggleForm(): void {
    this.showForm.update(v => !v);
    if (!this.showForm()) {
      this.editingTask.set(null);
    }
  }
}
