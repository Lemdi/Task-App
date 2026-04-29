import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { TaskFormComponent } from './task-form.component';
import { Task } from '../../models/task.model';

describe('TaskFormComponent', () => {
  let component: TaskFormComponent;
  let fixture: ComponentFixture<TaskFormComponent>;

  const mockTask: Task = {
    id: '1',
    title: 'Existing Task',
    description: 'A task to edit',
    status: 'pending',
    priority: 'high',
    dueDate: '2024-12-31',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskFormComponent, FormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(TaskFormComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show "New Task" title when not editing', () => {
    fixture.detectChanges();
    expect(component.formTitle).toBe('New Task');
  });

  it('should show "Edit Task" title when editing', () => {
    component.editingTask = mockTask;
    fixture.detectChanges();
    expect(component.formTitle).toBe('Edit Task');
  });

  it('should populate form fields when editing', () => {
    component.editingTask = mockTask;
    component.ngOnInit();

    expect(component.title).toBe('Existing Task');
    expect(component.description).toBe('A task to edit');
    expect(component.priority).toBe('high');
    expect(component.dueDate).toBe('2024-12-31');
  });

  it('should emit taskCreated event on form submit when creating', (done) => {
    component.title = 'New Task Title';
    component.description = 'Task description';
    component.priority = 'medium';
    component.dueDate = '2024-12-25';

    component.taskCreated.subscribe(input => {
      expect(input.title).toBe('New Task Title');
      expect(input.description).toBe('Task description');
      expect(input.priority).toBe('medium');
      done();
    });

    component.onSubmit();
  });

  it('should emit taskUpdated event on form submit when editing', (done) => {
    component.editingTask = mockTask;
    component.title = 'Updated Title';
    component.description = 'Updated description';

    component.taskUpdated.subscribe(input => {
      expect(input.title).toBe('Updated Title');
      expect(input.description).toBe('Updated description');
      done();
    });

    component.onSubmit();
  });

  it('should not submit if title is empty', () => {
    spyOn(window, 'alert');
    component.title = '';

    component.onSubmit();

    expect(window.alert).toHaveBeenCalled();
  });

  it('should emit cancelled event on cancel', (done) => {
    component.cancelled.subscribe(() => {
      done();
    });

    component.onCancel();
  });

  it('should reset form after submit', () => {
    component.title = 'Task';
    component.description = 'Description';
    component.priority = 'high';
    component.dueDate = '2024-12-31';

    component.onSubmit();

    expect(component.title).toBe('');
    expect(component.description).toBe('');
    expect(component.priority).toBe('medium');
    expect(component.dueDate).toBe('');
  });

  it('should have correct submit button text when creating', () => {
    component.editingTask = null;
    expect(component.submitButtonText).toBe('Create Task');
  });

  it('should have correct submit button text when editing', () => {
    component.editingTask = mockTask;
    expect(component.submitButtonText).toBe('Update Task');
  });
});
