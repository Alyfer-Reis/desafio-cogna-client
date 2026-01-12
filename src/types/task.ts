// src/types/task.ts

export type TaskStatus = 'pending' | 'progress' | 'completed';

export interface Task {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
  createdAt: string; // Vem como string ISO do backend (JSON)
  updatedAt: string;
  userId: number;
}

export interface TaskCreateDto {
  title: string;
  description: string;
}

export interface TaskUpdateDto {
  title: string;
  description: string;
  status: TaskStatus;
}