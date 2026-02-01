import { Component, inject, signal } from '@angular/core';

import { Router, RouterLink } from '@angular/router';

import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';

import { AuthService } from '@features/auth/services/auth/auth.service';

@Component({
  selector: 'app-sign-in',
  imports: [
    RouterLink,
    ReactiveFormsModule,

    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
  ],
  templateUrl: './sign-in.page.html',
  styleUrl: './sign-in.page.scss',
})
export class SignInPage {
  private router = inject(Router);
  private authService = inject(AuthService);

  signInForm = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),

    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  get email() {
    return this.signInForm.controls.email;
  }

  get emailErrorMessage() {
    if (this.email.hasError('required')) {
      return 'Enter a email address.';
    }

    if (this.email.hasError('email')) {
      return 'Please enter a valid email address.';
    }

    return '';
  }

  get password() {
    return this.signInForm.controls.password;
  }

  get passwordErrorMessage() {
    if (this.password.hasError('required')) {
      return 'Enter a password.';
    }

    return '';
  }

  hide = signal(true);

  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }

  async onSubmit() {
    await this.authService.signIn(this.signInForm.getRawValue());

    this.router.navigate(['']);
  }
}
