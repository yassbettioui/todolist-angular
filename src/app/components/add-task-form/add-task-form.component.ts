import { Component, Input, Output, EventEmitter, inject, OnChanges } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { TodoApiService } from '../../services/todo-api.service';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-add-task-form',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatButtonModule
  ],
  templateUrl: './add-task-form.component.html',
  styleUrls: ['./add-task-form.component.css']
})
export class AddTaskFormComponent {
  private todoApi = inject(TodoApiService);

  @Input() taskToEdit: Task | null = null;
  @Output() taskAdded = new EventEmitter<Task>();
  @Output() taskUpdated = new EventEmitter<Task>();
  @Output() cancelled = new EventEmitter<void>();

  title = '';
  description = '';
  isLoading = false;

  ngOnChanges() {
    if (this.taskToEdit) {
      this.title = this.taskToEdit.title;
      this.description = this.taskToEdit.description ?? '';
    } else {
      this.resetForm();
    }
  }

  onSubmit(form: NgForm) {
    if (form.invalid) return;

    this.isLoading = true;

    if (this.taskToEdit) {
      this.updateTask();
    } else {
      this.createTask();
    }
  }

  private createTask() {
    this.todoApi.createTask({
      title: this.title,
      description: this.description
    }).subscribe({
      next: (task) => {
        this.handleSuccess(task);
        this.taskAdded.emit(task);
      },
      error: this.handleError
    });
  }

  private updateTask() {
    if (!this.taskToEdit) return;

    this.todoApi.updateTask(this.taskToEdit.id, {
      title: this.title,
      description: this.description,
      completed: this.taskToEdit.completed
    }).subscribe({
      next: (task) => {
        this.handleSuccess(task);
        this.taskUpdated.emit(task);
      },
      error: this.handleError
    });
  }

  private handleSuccess(task: Task) {
    this.resetForm();
    this.isLoading = false;
  }

  private handleError = (err: any) => {
    console.error('Error:', err);
    this.isLoading = false;
  };

  private resetForm() {
    this.title = '';
    this.description = '';
  }

  onCancel() {
    this.cancelled.emit();
    this.resetForm();
  }
}
