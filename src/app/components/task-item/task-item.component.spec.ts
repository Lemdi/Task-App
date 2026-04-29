import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskItemComponent } from './task-item.component';
import { Task } from '../../models/task.model';

describe('TaskItemComponent', () => {
  let component: TaskItemComponent;
  let fixture: ComponentFixture<TaskItemComponent>;

  const mockTask: Task = {
    id: '1',
    title: 'Test Task',
    description: 'A test task',
    status: 'pending',
    priority: 'high',
    dueDate: '2024-12-31',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskItemComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(TaskItemComponent);
    component = fixture.componentInstance;
    component.task = mockTask;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display task title', () => {
    expect(component.task.title).toBe('Test Task');
  });

  it('should display task description', () => {
    expect(component.task.description).toBe('A test task');
  });

  it('should emit deleted event on delete', (done) => {
    spyOn(window, 'confirm').and.returnValue(true);

    component.deleted.subscribe(id => {
      expect(id).toBe('1');
      done();
    });

    component.onDelete();
  });

  it('should not emit deleted event if delete is cancelled', () => {
    spyOn(window, 'confirm').and.returnValue(false);
    spyOn(component.deleted, 'emit');

    component.onDelete();

    expect(component.deleted.emit).not.toHaveBeenCalled();
  });

  it('should emit updated event on status change', (done) => {
    component.updated.subscribe(task => {
      expect(task.status).toBe('completed');
      done();
    });

    component.onStatusChange('completed');
  });

  it('should emit selected event on click', (done) => {
    component.selected.subscribe(task => {
      expect(task.id).toBe('1');
      done();
    });

    component.onClick();
  });

  it('should get correct priority color', () => {
    expect(component.getPriorityColor()).toBe('#ef4444');
  });

  it('should get correct status color', () => {
    expect(component.getStatusColor()).toBe('#6b7280');
  });

  it('should get status label', () => {
    expect(component.getStatusLabel()).toBe('Pending');
  });

  it('should detect overdue tasks', () => {
    const pastDate = new Date();
    pastDate.setDate(pastDate.getDate() - 1);
    component.task.dueDate = pastDate.toISOString();

    expect(component.isOverdue()).toBeTruthy();
  });

  it('should not mark completed tasks as overdue', () => {
    const pastDate = new Date();
    pastDate.setDate(pastDate.getDate() - 1);
    component.task.dueDate = pastDate.toISOString();
    component.task.status = 'completed';

    expect(component.isOverdue()).toBeFalsy();
  });

  it('should format date correctly', () => {
    const formatted = component.formatDate('2024-12-31T00:00:00Z');
    expect(formatted).toContain('Dec');
    expect(formatted).toContain('31');
    expect(formatted).toContain('2024');
  });
});
