export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'DONE' | 'BLOCKED';

export interface Task {
  id: number;
  title: string;
  description: string | null;
  status: string;
  projectId: number;
  assignedUserId: number | null;
}

export interface TaskRequest {
  title: string;
  description?: string | null;
  status: string;
  projectId: number;
  assignedUserId?: number | null;
}

export const TASK_STATUS_OPTIONS: { value: TaskStatus; label: string }[] = [
  { value: 'TODO', label: 'To Do' },
  { value: 'IN_PROGRESS', label: 'In Progress' },
  { value: 'DONE', label: 'Done' },
  { value: 'BLOCKED', label: 'Blocked' },
];
