import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './login-component.html',
  styleUrls: ['./login-component.css']
})
export class LoginComponent {
  errorMessage = '';
  private fb = inject(FormBuilder);


  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  login() {
    console.log('Se ejecutó login()');

    if (this.form.invalid) {
      console.log('Formulario inválido');
      return;
    }

    const { email, password } = this.form.value;
    console.log('Datos enviados:', { email, password });

    this.authService.login(email!, password!).subscribe({
      next: (res) => {
        //console.log('Login exitoso:', res);
        this.authService.saveToken(res.token);
        this.router.navigate(['/tasks']);
      },
      error: (err) => {
        //console.error('Error al iniciar sesión:', err);
        this.errorMessage = 'Error de datos de acceso', err;
        //console.log('Detalle del error:', err.error);
      }
    });
  }
}
