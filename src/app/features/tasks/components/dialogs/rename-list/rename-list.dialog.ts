import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { TaskService } from '@features/tasks/services/task/task.service';

@Component({
  selector: 'app-rename-list',
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
  ],
  templateUrl: './rename-list.dialog.html',
  styleUrl: './rename-list.dialog.scss',
})
export class RenameListDialog {
  private taskService = inject(TaskService);


  readonly listName = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required],
  });

  renameList() {
    this.taskService.renameList(this.listName.value);
  }
}
