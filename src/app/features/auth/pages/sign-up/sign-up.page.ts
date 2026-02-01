import { Component, inject, signal } from '@angular/core';

import { Router, RouterLink } from '@angular/router';

import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';

import { AuthService } from '@features/auth/services/auth/auth.service';

@Component({
  selector: 'app-sign-up',
  imports: [
    RouterLink,
    ReactiveFormsModule,

    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatRadioModule,
    MatSelectModule,
  ],
  templateUrl: './sign-up.page.html',
  styleUrl: './sign-up.page.scss',
})
export class SignUpPage {
  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  private authService = inject(AuthService);

  signUpForm = this.formBuilder.nonNullable.group({
    firstName: ['', [Validators.required]],

    surName: [null],

    // birthDate: [this.date.getDate(), [Validators.required]],

    // birthMonth: [this.date.toDateString().split(' ')[1], [Validators.required]],

    // birthYear: [this.date.getFullYear(), [Validators.required]],

    gender: ['', [Validators.required]],

    email: ['', [Validators.required, Validators.email]],

    phoneNumber: [''],

    password: ['', [Validators.required]],
  });

  get firstName() {
    return this.signUpForm.controls.firstName;
  }

  get firstNameErrorMessage() {
    if (this.firstName.hasError('required')) {
      return 'Enter a first name.';
    }

    return '';
  }

  get surName() {
    return this.signUpForm.controls.surName;
  }

  // get birthDate() {
  //   return this.signUpForm.controls.birthDate;
  // }

  // get birthMonth() {
  //   return this.signUpForm.controls.birthMonth;
  // }

  // get birthYear() {
  //   return this.signUpForm.controls.birthYear;
  // }

  get gender() {
    return this.signUpForm.controls.gender;
  }

  // get genderErrorMessage() {
  //   if (this.gender.untouched) {
  //     return '';
  //   }

  //   if (this.gender.hasError('required')) {
  //     return 'Please choose a gender.';
  //   }

  //   return '';
  // }

  get email() {
    return this.signUpForm.controls.email;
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

  get phoneNumber() {
    return this.signUpForm.controls.phoneNumber;
  }

  get password() {
    return this.signUpForm.controls.password;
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
    await this.authService.signUp(this.signUpForm.getRawValue());

    this.router.navigate(['']);
  }
}
