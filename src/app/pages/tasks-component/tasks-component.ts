import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { TaskService } from '../../services/task.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormUtils } from '../../utils/forms-utils';
import { Observable } from 'rxjs';


@Component({
  selector: 'app-tasks-component',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './tasks-component.html',
  styleUrl: './tasks-component.css',
})
export class TasksComponent implements OnInit {
  tasks: any[] = [];
  private fb = inject(FormBuilder);
  token!: string;
  formUtil = FormUtils;
  editingId: number | null = null;
  isLoading = false;
  errorMessage: string | null = null;
  sucessMessage: string | null = null;

  form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: ['', [Validators.required, Validators.maxLength(255)]],
    status: ['por_iniciar'],
  });



  constructor(
    private auth: AuthService,
    private taskService: TaskService,
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.token = this.auth.getToken() ?? '';
    console.log(this.token);
    if (!this.token) {
      this.router.navigate(['/login']);
      return;
    }
    this.loadTasks();
    this.cdr.detectChanges();
  }

  loadTasks(): void {
    this.isLoading = true;
    this.taskService.getTasks().subscribe({
      next: (res) => {
        this.tasks = res;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.isLoading = false;
        if (err.status === 401) {
          this.auth.clearToken();
          this.router.navigate(['/login']);
        }
      },
    });
  }


  saveTask(): void {
    if (this.form.invalid) return;

    this.token = this.auth.getToken() ?? '';
    if (!this.token) {
      this.auth.clearToken();
      this.router.navigate(['/login']);
      return;
    }

    const taskData = this.form.value;
    let request: Observable<any>;

    if (this.editingId) {
      request = this.taskService.updateTask(this.editingId, taskData);
    } else {
      request = this.taskService.createTask(taskData);
    }

    request.subscribe({
      next: (res) => {

        this.form.reset({ status: 'por_iniciar' });
        this.editingId = null;
        this.sucessMessage = 'Se ha guardado correctamente';
        this.loadTasks();
        this.cdr.detectChanges();
      },
      error: (err) => {
        //console.error('Error al guardar tarea:', err);

        if (err.status === 401) {
          this.errorMessage = 'Sesión expirada. Por favor, inicia sesión nuevamente.';
          this.auth.clearToken();
          this.router.navigate(['/login']);
        }

        else if (err.status === 500) {
          this.errorMessage = 'Error interno del servidor. Verifica que tu sesión sea válida y vuelve a intentarlo.';
        }

        else {
          this.errorMessage = `Error al guardar tarea: ${err.message || 'Desconocido'}`;
        }
      }
    });
  }




  edit(task: any): void {
    this.editingId = task.id;
    this.form.patchValue(task);
    this.cdr.detectChanges();
  }

  cancelEdit(): void {
    this.editingId = null;
    this.form.reset({ status: 'por_iniciar' });
  }

  delete(id: number): void {
    this.taskService.deleteTask(id).subscribe({
      next: () => this.loadTasks(),
      error: (err) => console.error('Error al eliminar tarea:', err),
    });
    this.cdr.detectChanges();
  }

  logout(): void {
    this.auth.clearToken();
    this.router.navigate(['/login']);
  }


  trackByTaskId(index: number, task: any): number {
    return task.id;
  }
}