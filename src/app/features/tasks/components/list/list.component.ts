import { AsyncPipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { TaskService } from '@features/tasks/services/task/task.service';
import { RenameListDialog } from '../dialogs/rename-list/rename-list.dialog';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-list',
  imports: [
    AsyncPipe,
    MatButtonModule,
    MatCardModule,
    MatCheckboxModule,
    MatIconModule,
    MatMenuModule,
  ],
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss',
})
export class ListComponent implements OnInit {
  private taskService = inject(TaskService);
  readonly dialog = inject(MatDialog);

  list = this.taskService.selectedList$;

  get tasks$() {
    return this.taskService.tasks$;
  }

  ngOnInit(): void {}

  renameList() {
    this.dialog.open(RenameListDialog);
  }

  deleteList() {
    this.taskService.deleteSelectedList();
  }

  deleteTask(taskId: string) {
    this.taskService.deleteTask(taskId);
  }

  onToggleTaskComplete(taskId: string, currentState: boolean) {
    this.taskService.setTaskCompletion(taskId, !currentState);
  }
}
