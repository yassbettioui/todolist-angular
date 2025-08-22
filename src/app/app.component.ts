import { Component } from '@angular/core';
import {AddTaskFormComponent} from './components/add-task-form/add-task-form.component';
import {TaskListComponent} from './components/task-list/task-list.component';
import {TaskCardComponent} from './components/task-card/task-card.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TaskListComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {}
