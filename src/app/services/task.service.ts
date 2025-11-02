import { Injectable } from '@angular/core';
import { environment } from '../scripts/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from './auth.service';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private apiUrl = `${environment.apiUrl}/tasks`;

  constructor(private http: HttpClient, private auth: AuthService) { }

  /** Encabezados con el token del usuario */
  private getAuthHeaders(): HttpHeaders {
    const token = this.auth.getToken();
    if (!token) {
      throw new Error('No se encontró token de autenticación. Debes iniciar sesión.');

    }
    return new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    });
  }

  /** Obtener todas las tareas */
  getTasks(): Observable<any> {
    return this.http.get(this.apiUrl, { headers: this.getAuthHeaders() });
  }

  /** Crear una nueva tarea */
  createTask(taskData: any): Observable<any> {
    return this.http.post(this.apiUrl, taskData, { headers: this.getAuthHeaders() });
  }

  /** Actualizar tarea */
  updateTask(id: number, taskData: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, taskData, { headers: this.getAuthHeaders() });
  }

  /** Eliminar tarea */
  deleteTask(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, { headers: this.getAuthHeaders() });
  }

}