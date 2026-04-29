import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskListComponent } from './task-list.component';
import { Task } from '../../models/task.model';

describe('TaskListComponent', () => {
  let component: TaskListComponent;
  let fixture: ComponentFixture<TaskListComponent>;

  const mockTasks: Task[] = [
    {
      id: '1',
      title: 'Task 1',
      description: 'Description 1',
      status: 'pending',
      priority: 'high',
      dueDate: '2024-12-31',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: '2',
      title: 'Task 2',
      description: 'Description 2',
      status: 'completed',
      priority: 'low',
      dueDate: '2024-11-30',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskListComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(TaskListComponent);
    component = fixture.componentInstance;
    component.tasks = mockTasks;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display all tasks when filter is "all"', () => {
    component.filterStatus.set('all');
    const filtered = component.filteredTasks();
    expect(filtered.length).toBe(2);
  });

  it('should filter tasks by status', () => {
    component.filterStatus.set('pending');
    const filtered = component.filteredTasks();
    expect(filtered.every(t => t.status === 'pending')).toBeTruthy();
  });

  it('should filter tasks by priority', () => {
    component.filterPriority.set('high');
    const filtered = component.filteredTasks();
    expect(filtered.every(t => t.priority === 'high')).toBeTruthy();
  });

  it('should emit taskDeleted event', (done) => {
    component.taskDeleted.subscribe(id => {
      expect(id).toBe('1');
      done();
    });

    component.onTaskDeleted('1');
  });

  it('should emit taskUpdated event', (done) => {
    const updatedTask = mockTasks[0];
    component.taskUpdated.subscribe(task => {
      expect(task.id).toBe(updatedTask.id);
      done();
    });

    component.onTaskUpdated(updatedTask);
  });

  it('should emit taskSelected event', (done) => {
    const selectedTask = mockTasks[0];
    component.taskSelected.subscribe(task => {
      expect(task.id).toBe(selectedTask.id);
      done();
    });

    component.onTaskSelected(selectedTask);
  });

  it('should sort tasks by due date', () => {
    component.setSortBy('dueDate');
    const filtered = component.filteredTasks();
    
    for (let i = 0; i < filtered.length - 1; i++) {
      if (filtered[i].dueDate && filtered[i + 1].dueDate) {
        const date1 = new Date(filtered[i].dueDate!).getTime();
        const date2 = new Date(filtered[i + 1].dueDate!).getTime();
        expect(date1 <= date2).toBeTruthy();
      }
    }
  });

  it('should get correct priority color', () => {
    expect(component.getPriorityColor('high')).toBe('#ef4444');
    expect(component.getPriorityColor('medium')).toBe('#f59e0b');
    expect(component.getPriorityColor('low')).toBe('#10b981');
  });

  it('should get correct status color', () => {
    expect(component.getStatusColor('pending')).toBe('#6b7280');
    expect(component.getStatusColor('in-progress')).toBe('#3b82f6');
    expect(component.getStatusColor('completed')).toBe('#10b981');
  });
});
