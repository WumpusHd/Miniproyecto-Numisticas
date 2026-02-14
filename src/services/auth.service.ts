import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private _isAdmin = signal(false);
  isAdmin$ = this._isAdmin.asReadonly();

  login(username: string, password: string):boolean {
    // Simulate authentication
    if (username === 'admin' && password === 'password') {
      this._isAdmin.set(true);
      return true;
    }
    return false;
  }

  logout() {
    this._isAdmin.set(false);
  }
}
