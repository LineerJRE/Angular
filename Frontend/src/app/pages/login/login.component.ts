import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  cargando: boolean = false;
  error: string = '';

  form = this.fb.group({
    email: [
      '',
      [
        Validators.required,
        Validators.email
      ]
    ],
    password: [
      '',
      [
        Validators.required,
        Validators.minLength(5)
      ]
    ]
  });

  login() {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.cargando = true;
    this.error = '';

    this.authService
      .login(this.form.value as any)
      .subscribe({
        next: (respuesta: any) => {

          this.cargando = false;

          // Guardar token si el backend lo devuelve
          if (respuesta.token) {
            localStorage.setItem('token', respuesta.token);
          }

          alert('Inicio de sesión exitoso');

          this.router.navigate(['/home']);
        },

        error: (error: any) => {

          this.cargando = false;

          this.error =
            error.error?.msg ||
            'Correo o contraseña incorrectos';
        }
      });

  }

}