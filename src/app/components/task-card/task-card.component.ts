import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Task } from '../../models/task.model';
import { DatePipe } from '@angular/common';
import { TaskStatusButtonComponent } from '../task-status-button/task-status-button.component';
import { MatIconModule } from '@angular/material/icon';
@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [DatePipe,DatePipe, MatIconModule],
  templateUrl: './task-card.component.html',
  styleUrls: ['./task-card.component.css']
})
export class TaskCardComponent {
  @Input({ required: true }) task!: Task;
  @Output() updateStatus = new EventEmitter<{id: string, completed: boolean}>();
  @Output() edit = new EventEmitter<Task>();



  onStatusChanged(completed: boolean) {
    this.updateStatus.emit({
      id: this.task.id,
      completed
    });
  }

  toggleStatus() {

  }

  onEdit() {
    this.edit.emit(this.task);
  }
}
