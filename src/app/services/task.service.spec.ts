import { TestBed } from '@angular/core/testing';
import { TaskService } from './task.service';
import { CreateTaskInput, Task } from '../models/task.model';

describe('TaskService', () => {
  let service: TaskService;
  let store: { [key: string]: string } = {};

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskService);

    // Mock localStorage
    const mockLocalStorage = {
      getItem: (key: string) => store[key] || null,
      setItem: (key: string, value: string) => {
        store[key] = value;
      },
      removeItem: (key: string) => {
        delete store[key];
      },
      clear: () => {
        store = {};
      }
    };

    spyOn(localStorage, 'getItem').and.callFake(mockLocalStorage.getItem);
    spyOn(localStorage, 'setItem').and.callFake(mockLocalStorage.setItem);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should create a task', () => {
    const input: CreateTaskInput = {
      title: 'Test Task',
      description: 'A test task',
      priority: 'high',
      dueDate: '2024-12-31'
    };

    const task = service.createTask(input);

    expect(task.id).toBeDefined();
    expect(task.title).toBe('Test Task');
    expect(task.description).toBe('A test task');
    expect(task.priority).toBe('high');
    expect(task.status).toBe('pending');
  });

  it('should return all tasks', () => {
    const input: CreateTaskInput = {
      title: 'Task 1',
      description: 'First task',
      priority: 'medium',
      dueDate: null
    };

    service.createTask(input);
    const tasks = service.getTasks();

    expect(tasks().length).toBeGreaterThan(0);
  });

  it('should update a task', () => {
    const input: CreateTaskInput = {
      title: 'Original Title',
      description: 'Original Description',
      priority: 'low',
      dueDate: null
    };

    const task = service.createTask(input);
    const updated = service.updateTask(task.id, { title: 'Updated Title' });

    expect(updated).toBeTruthy();
    expect(updated?.title).toBe('Updated Title');
  });

  it('should delete a task', () => {
    const input: CreateTaskInput = {
      title: 'Task to Delete',
      description: '',
      priority: 'medium',
      dueDate: null
    };

    const task = service.createTask(input);
    const initialCount = service.getTasks()().length;

    const deleted = service.deleteTask(task.id);

    expect(deleted).toBeTruthy();
    expect(service.getTasks()().length).toBe(initialCount - 1);
  });

  it('should persist tasks to localStorage', () => {
    const input: CreateTaskInput = {
      title: 'Persistence Test',
      description: '',
      priority: 'high',
      dueDate: null
    };

    service.createTask(input);

    expect(localStorage.setItem).toHaveBeenCalled();
  });

  it('should get task by ID', () => {
    const input: CreateTaskInput = {
      title: 'Find Me',
      description: '',
      priority: 'medium',
      dueDate: null
    };

    const task = service.createTask(input);
    const found = service.getTaskById(task.id);

    expect(found).toBeTruthy();
    expect(found?.id).toBe(task.id);
  });

  it('should return null when updating non-existent task', () => {
    const result = service.updateTask('non-existent-id', { title: 'New Title' });
    expect(result).toBeNull();
  });

  it('should return false when deleting non-existent task', () => {
    const result = service.deleteTask('non-existent-id');
    expect(result).toBeFalsy();
  });
});
