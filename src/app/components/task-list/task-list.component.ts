import {Component, EventEmitter, Inject, Input, OnInit, Output} from '@angular/core';
import { Observable } from 'rxjs';
import { Task } from '../../models/task.model';
import { TodoApiService } from '../../services/todo-api.service';
import {CommonModule} from '@angular/common';
import {TaskCardComponent} from '../task-card/task-card.component';
import {MatIconModule} from '@angular/material/icon';
import {AddTaskFormComponent} from '../add-task-form/add-task-form.component';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css'],
 imports:[ CommonModule,TaskCardComponent,MatIconModule,AddTaskFormComponent]
})
export class TaskListComponent implements OnInit {
  tasks$!: Observable<Task[]>;
  @Input() task!: Task;
  @Output() edit = new EventEmitter<Task>();
  constructor(private todoService: TodoApiService) {}

  ngOnInit(): void {
    this.fetchTasks();
  }

  fetchTasks(): void {
    this.tasks$ = this.todoService.getAllTasks();
  }
  onTaskAdded() {
    this.tasks$ = this.todoService.getAllTasks(); // Rafraîchit la liste
  }
  selectedTask: Task | null = null;

  onEditTask(task: Task) {
    this.selectedTask = task;
  }

  onTaskUpdated(updatedTask: Task) {
    this.fetchTasks(); // Rafraîchit la liste
    this.selectedTask = null; // Quitte le mode édition
  }

  onEditCancelled() {
    this.selectedTask = null;
  }

  onEdit() {
    this.edit.emit(this.task);

  }
}
