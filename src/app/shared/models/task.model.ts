export interface CreateTask {
  title: string;
  isCompleted: boolean;
}

export interface Task {
  id: string;
  title: string;
  isCompleted: boolean;
}

export interface TaskList {
  id: string;
  name: string;
}
