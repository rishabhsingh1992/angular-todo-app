import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { TaskService } from '@features/tasks/services/task/task.service';

@Component({
  selector: 'app-create-task',
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
  ],
  templateUrl: './create-task.dialog.html',
  styleUrl: './create-task.dialog.scss',
})
export class CreateTaskDialog {
  private taskService = inject(TaskService);

  readonly taskTitle = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required],
  });

  createTask() {
    this.taskService.createTask(this.taskTitle.value);
  }
}
