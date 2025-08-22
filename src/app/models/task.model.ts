import { StoreObject } from '@apollo/client/core';

export interface Task extends StoreObject {
  id: string;
  title: string;
  description?: string | null;
  completed: boolean;
  createdAt: Date;
}

export interface TaskInput {
  title: string;
  description?: string | null;
  completed?: boolean;
}

