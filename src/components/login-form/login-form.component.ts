import { Component, ChangeDetectionStrategy, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { inject } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { signal } from '@angular/core';

@Component({
  selector: 'app-login-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginFormComponent {
  loginSuccess = output<void>();
  cancel = output<void>();

  // FIX: Explicitly type `fb` as FormBuilder. The type inference was failing and incorrectly assigning `unknown`.
  private fb: FormBuilder = inject(FormBuilder);
  private authService = inject(AuthService);

  hasError = signal(false);

  loginForm = this.fb.group({
    username: ['admin', Validators.required],
    password: ['password', Validators.required],
  });

  onSubmit() {
    this.hasError.set(false);
    if (this.loginForm.valid) {
      const { username, password } = this.loginForm.getRawValue();
      if (this.authService.login(username!, password!)) {
        this.loginSuccess.emit();
      } else {
        this.hasError.set(true);
      }
    }
  }

  onCancel() {
    this.cancel.emit();
  }
}
