import { Injectable, inject } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { Observable, catchError, map, throwError } from 'rxjs';
import { gql } from 'graphql-tag';
import {Task, TaskInput} from '../models/task.model';

// Définition des requêtes et mutations en constantes
const GET_ALL_TASKS = gql`
  query GetAllTasks {
    allTasks {
      id
      title
      description
      completed
      createdAt
    }
  }
`;

const GET_TASK_BY_ID = gql`
  query GetTaskById($id: ID!) {
    taskById(id: $id) {
      id
      title
      description
      completed
      createdAt
    }
  }
`;

const CREATE_TASK = gql`
  mutation CreateTask($input: TaskInput!) {
    createTask(taskInput: $input) {
      id
      title
      description
      completed
      createdAt
    }
  }
`;

const UPDATE_TASK = gql`
  mutation UpdateTask($id: ID!, $input: TaskInput!) {
    updateTask(id: $id, taskInput: $input) {
      id
      title
      description
      completed
      createdAt
    }
  }
`;

const DELETE_TASK = gql`
  mutation DeleteTask($id: ID!) {
    deleteTask(id: $id)
  }
`;

@Injectable({ providedIn: 'root' })
export class TodoApiService {
  private apollo = inject(Apollo);

  // Gestion centralisée des erreurs
  private handleError(operation = 'operation') {
    return (error: any) => {
      console.error(`${operation} failed:`, error);
      return throwError(() => new Error(`${operation} failed`));
    };
  }

  // Récupère toutes les tâches
  getAllTasks(): Observable<Task[]> {
    return this.apollo.watchQuery<{ allTasks: Task[] }>({
      query: GET_ALL_TASKS,
      fetchPolicy: 'cache-and-network'
    }).valueChanges.pipe(
      map(result => result.data.allTasks),
      catchError(this.handleError('getAllTasks'))
    );
  }

  // Récupère une tâche par ID
  getTaskById(id: string): Observable<Task> {
    return this.apollo.watchQuery<{ taskById: Task }>({
      query: GET_TASK_BY_ID,
      variables: { id }
    }).valueChanges.pipe(
      map(result => result.data.taskById),
      catchError(this.handleError('getTaskById'))
    );
  }

  // Crée une nouvelle tâche
  createTask(taskInput: TaskInput): Observable<Task> {
    return this.apollo.mutate<{ createTask: Task }>({
      mutation: CREATE_TASK,
      variables: { input: taskInput },
      refetchQueries: [{ query: GET_ALL_TASKS }]
      // Optionnel : mise à jour manuelle du cache
      /*
      update: (cache, { data }) => {
        const newTask = data?.createTask;
        const existing = cache.readQuery<{ allTasks: Task[] }>({ query: GET_ALL_TASKS });
        if (existing && newTask) {
          cache.writeQuery({
            query: GET_ALL_TASKS,
            data: { allTasks: [newTask, ...existing.allTasks] }
          });
        }
      }
      */
    }).pipe(
      map(result => result.data?.createTask as Task),
      catchError(this.handleError('createTask'))
    );
  }

  // Met à jour une tâche existante
  updateTask(id: string, taskInput: TaskInput): Observable<Task> {
    return this.apollo.mutate<{ updateTask: Task }>({
      mutation: UPDATE_TASK,
      variables: { id, input: taskInput }
    }).pipe(
      map(result => result.data!.updateTask),
      catchError(this.handleError('updateTask'))
    );
  }

  // Change le statut "completed" d'une tâche
  toggleTaskCompleted(task: Task): Observable<Task> {
    const updatedInput: TaskInput = {
      title: task.title,
      description: task.description,
      completed: !task.completed
    };
    return this.updateTask(task.id, updatedInput);
  }

  // Supprime une tâche
  deleteTask(id: string): Observable<boolean> {
    return this.apollo.mutate<{ deleteTask: boolean }>({
      mutation: DELETE_TASK,
      variables: { id },
      refetchQueries: [{ query: GET_ALL_TASKS }],
      update: (cache) => {
        cache.evict({ id: `Task:${id}` });
        cache.gc();
      }
    }).pipe(
      map(result => result.data!.deleteTask),
      catchError(this.handleError('deleteTask'))
    );
  }
 /* // Sans optimisticResponse (plus sûr si problème avec createdAt)
  updateTaskStatus(id: string, completed: boolean): Observable<Task> {
    return this.apollo.mutate<{ updateTaskStatus: Task }>({
      mutation: gql`
        mutation UpdateTaskStatus($id: ID!, $completed: Boolean!) {
          updateTaskStatus(id: $id, completed: $completed) {
            id
            title
            description
            completed
            createdAt
          }
        }
      `,
      variables: { id, completed }
    }).pipe(
      map(result => TaskModel.fromGraphQL(result.data!.updateTaskStatus))
    );
  }*/

}
