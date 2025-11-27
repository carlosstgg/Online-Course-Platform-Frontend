import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CursoService } from '../../../services/curso';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lista-profesores',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './lista-profesores.html',
  styleUrl: './lista-profesores.scss',
})
export class ListaProfesores implements OnInit {
  profesores: any[] = [];
  loading: boolean = true;

  constructor(
    private cursoService: CursoService,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarProfesores();
  }

  cargarProfesores() {
    this.loading = true;
    this.cursoService.obtenerProfesores().subscribe({
      next: (data) => {
        if (Array.isArray(data)) {
          this.profesores = data;
        } else {
          this.profesores = [];
        }
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al cargar profesores', err);
        this.profesores = [];
        this.loading = false;
        this.cdr.detectChanges();

      }
    });
  }

  editarProfesor(id: string) {
    this.router.navigate(['/profesores/editar', id]);
  }

  eliminarProfesor(id: string) {
    if (confirm('¿Estás seguro de que deseas eliminar este profesor?')) {
      this.cursoService.eliminarProfesor(id).subscribe({
        next: (res) => {
          console.log('Profesor eliminado', res);
          alert('Profesor eliminado exitosamente');
          this.cargarProfesores();
        },
        error: (err) => {
          console.error('Error al eliminar profesor', err);
          if (err.status === 400) {
            alert('No se puede eliminar el profesor porque tiene cursos asignados.');
          } else {
            alert('Error al eliminar profesor');
          }
        }
      });
    }
  }
}
