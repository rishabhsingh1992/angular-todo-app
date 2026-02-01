import { inject, Injectable } from '@angular/core';

import {
  Auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  user,
} from '@angular/fire/auth';

import {
  doc,
  Firestore,
  serverTimestamp,
  setDoc,
} from '@angular/fire/firestore';

import { SignIn, SignUp } from '@models/auth.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly auth = inject(Auth);
  private readonly firestore = inject(Firestore);

  readonly user$ = user(this.auth);

  async signUp(signUpData: SignUp): Promise<void> {
    const { email, password, ...userData } = signUpData;

    const userCredential = await createUserWithEmailAndPassword(
      this.auth,
      email,
      password,
    );

    const { uid } = userCredential.user;

    await setDoc(doc(this.firestore, 'users', uid), {
      ...userData,
      email,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    await setDoc(doc(this.firestore, 'users', uid, 'todos', 'default'), {
      name: 'My Tasks',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    await setDoc(doc(this.firestore, 'users', uid, 'notes', 'default'), {
      name: 'Notes',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  async signIn({ email, password }: SignIn): Promise<void> {
    await signInWithEmailAndPassword(this.auth, email, password);
  }

  async signOut(): Promise<void> {
    await signOut(this.auth);
  }
}
