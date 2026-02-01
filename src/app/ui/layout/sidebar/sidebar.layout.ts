import { AsyncPipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatListModule } from '@angular/material/list';
import { CreateListDialog } from '@features/tasks/components/dialogs/create-list/create-list.dialog';
import { CreateTaskDialog } from '@features/tasks/components/dialogs/create-task/create-task.dialog';
import { TaskService } from '@features/tasks/services/task/task.service';
import { TaskList } from '@models/task.model';

@Component({
  selector: 'app-sidebar',
  imports: [AsyncPipe, MatButtonModule, MatListModule],
  templateUrl: './sidebar.layout.html',
  styleUrl: './sidebar.layout.scss',
})
export class SidebarLayout implements OnInit {
  private taskService = inject(TaskService);

  get lists$() {
    return this.taskService.lists$;
  }

  readonly dialog = inject(MatDialog);

  ngOnInit(): void {
    this.taskService.loadLists();
  }

  createTask() {
    this.dialog.open(CreateTaskDialog);
  }

  createList() {
    this.dialog.open(CreateListDialog);
  }

  onListSelected(list: TaskList) {
    this.taskService.selectList(list);
  }
}
