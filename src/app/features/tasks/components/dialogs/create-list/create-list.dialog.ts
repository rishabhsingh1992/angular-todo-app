import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { TaskService } from '@features/tasks/services/task/task.service';

@Component({
  selector: 'app-create-list',
  imports: [
    ReactiveFormsModule,

    MatButtonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
  ],
  templateUrl: './create-list.dialog.html',
  styleUrl: './create-list.dialog.scss',
})
export class CreateListDialog {
  private taskService = inject(TaskService);

  readonly listName = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required],
  });

  createList() {
    this.taskService.createList(this.listName.value);
  }
}
