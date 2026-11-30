
import { Injectable, signal } from '@angular/core';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User,
} from 'firebase/auth';

import { firebaseAuth } from '../firebase';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

 private readonly currentUser = signal<User | null>(null);
private readonly authReadyState = signal(false);

readonly user = this.currentUser.asReadonly();
readonly authReady = this.authReadyState.asReadonly();

constructor() {
  onAuthStateChanged(firebaseAuth, (user) => {
    this.currentUser.set(user);
    this.authReadyState.set(true);
  });
}


  async register(email: string, password: string): Promise<void> {
    await createUserWithEmailAndPassword(firebaseAuth, email, password);
  }


  async login(email: string, password: string): Promise<void> {
    await signInWithEmailAndPassword(firebaseAuth, email, password);
  }


  async logout(): Promise<void> {
    await signOut(firebaseAuth);
  }
}
