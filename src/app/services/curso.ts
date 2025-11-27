import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CursoService {
  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  obtenerCursos(): Observable<any> {
    return this.http.get(`${this.apiUrl}/cursos`);
  }

  obtenerProfesores(): Observable<any> {
    return this.http.get(`${this.apiUrl}/profesores`);
  }

  registrarCurso(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/cursos`, data);
  }

  registrarProfesor(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/profesores`, data);
  }

  obtenerCurso(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/cursos/${id}`);
  }

  actualizarCurso(id: string, data: any): Observable<any> {
    return this.http.patch(`${this.apiUrl}/cursos/${id}`, data);
  }

  eliminarCurso(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/cursos/${id}`);
  }

  obtenerProfesor(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/profesores/${id}`);
  }

  actualizarProfesor(id: string, data: any): Observable<any> {
    return this.http.patch(`${this.apiUrl}/profesores/${id}`, data);
  }

  eliminarProfesor(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/profesores/${id}`);
  }

  // Métodos para Temas
  obtenerTemas(idCurso: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/cursos/${idCurso}/temas`);
  }

  crearTema(tema: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/temas`, tema);
  }

  actualizarTema(id: string, tema: any): Observable<any> {
    return this.http.patch(`${this.apiUrl}/temas/${id}`, tema);
  }

  eliminarTema(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/temas/${id}`);
  }
}
