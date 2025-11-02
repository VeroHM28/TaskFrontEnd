import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { FormUtils } from '../../utils/forms-utils';

import { environment } from '../../scripts/environment';
import axios from 'axios';

@Component({
  selector: 'app-register-component',
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './register-component.html',
  styleUrl: './register-component.css',
})
export class RegisterComponent {
  error = '';
  private fb = inject(FormBuilder);
  formUtil = FormUtils;
  apiUrl = environment.apiUrl;

  myForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    password_confirmation: ['', Validators.required],
  });

  constructor(private auth: AuthService, private router: Router) { }

  async register() {
    if (this.myForm.valid) {
      try {
        await axios.post(`${environment.apiUrl}/register`, this.myForm.value);
        alert('Usuario registrado correctamente');
      } catch (error: any) {
        console.error(error.response?.data);
      }
    }
  }
}
