import { Component, Input, Output, EventEmitter } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import {Task} from '../../models';

@Component({
  selector: 'app-task-status-button',
  standalone: true,
  imports: [MatButtonModule, MatIconModule],
  template: `
    <button mat-icon-button (click)="toggleStatus()" [color]="task.completed ? 'primary' : ''">
      <mat-icon>{{ task.completed ? 'check_circle' : 'radio_button_unchecked' }}</mat-icon>
    </button>
  `,
  styles: [`
    button {
      transition: transform 0.2s;
    }
    button:hover {
      transform: scale(1.1);
    }
    .completed-icon {
      color: #4CAF50;
    }
  `]
})
export class TaskStatusButtonComponent {
  @Input() task!: Task;
  @Output() statusChanged = new EventEmitter<boolean>();

  toggleStatus() {
    this.statusChanged.emit(!this.task.completed);
  }
}
