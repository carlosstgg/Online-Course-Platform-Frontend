import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CursoService } from '../../../services/curso';

@Component({
  selector: 'app-detalle-curso',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './detalle-curso.html',
  styleUrl: './detalle-curso.scss',
})
export class DetalleCurso implements OnInit {
  curso: any;
  loading: boolean = true;
  error: string | null = null;
  editMode: boolean = false;
  profesores: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private cursoService: CursoService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.obtenerCurso(id);
      this.cargarProfesores();
    } else {
      this.loading = false;
      this.error = 'ID de curso no válido';
    }
  }

  obtenerCurso(id: string) {
    this.loading = true;
    this.error = null;
    this.cursoService.obtenerCurso(id).subscribe({
      next: (data) => {
        this.curso = data;
        this.loading = false;
        this.cargarTemas(id);
        this.cdr.detectChanges();

      },
      error: (err) => {
        console.error('Error al obtener curso', err);
        this.error = 'No se pudo cargar la información del curso.';
        this.loading = false;
        this.cdr.detectChanges();

      }
    });
  }

  cargarProfesores() {
    this.cursoService.obtenerProfesores().subscribe({
      next: (data) => {
        this.profesores = data;
      },
      error: (err) => console.error(err)
    });
  }

  activarEdicion() {
    this.editMode = true;
  }

  cancelarEdicion() {
    this.editMode = false;
    // Reload course to discard changes
    if (this.curso && this.curso.id_curso) {
      this.obtenerCurso(this.curso.id_curso);
    }
  }

  guardarCambios() {
    if (this.curso) {
      this.cursoService.actualizarCurso(this.curso.id_curso, this.curso).subscribe({
        next: (res) => {
          console.log('Curso actualizado', res);
          this.editMode = false;
          this.obtenerCurso(this.curso.id_curso); // Refresh data
          alert('Curso actualizado exitosamente');
        },
        error: (err) => {
          console.error('Error al actualizar curso', err);
          alert('Error al actualizar curso');
        }
      });
    }
  }

  eliminarCurso() {
    if (confirm('¿Estás seguro de que deseas eliminar este curso?')) {
      if (this.curso) {
        this.cursoService.eliminarCurso(this.curso.id_curso).subscribe({
          next: (res) => {
            console.log('Curso eliminado', res);
            alert('Curso eliminado exitosamente');
            this.router.navigate(['/cursos']);
          },
          error: (err) => {
            console.error('Error al eliminar curso', err);
            alert('Error al eliminar curso');
          }
        });
      }
    }
  }

  // Lógica para Temas
  temas: any[] = [];
  temaForm: any = { titulo: '', contenido: '', orden: 0 };
  isEditingTema: boolean = false;
  currentTemaId: string | null = null;
  showTemaForm: boolean = false;

  cargarTemas(idCurso: string) {
    this.cursoService.obtenerTemas(idCurso).subscribe({
      next: (data) => {
        this.temas = data;
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error al cargar temas', err)
    });
  }

  toggleTemaForm() {
    this.showTemaForm = !this.showTemaForm;
    if (!this.showTemaForm) {
      this.resetTemaForm();
    }
  }

  resetTemaForm() {
    this.temaForm = { titulo: '', contenido: '', orden: 0 };
    this.isEditingTema = false;
    this.currentTemaId = null;
  }

  guardarTema() {
    if (!this.curso) return;

    if (this.isEditingTema && this.currentTemaId) {
      this.cursoService.actualizarTema(this.currentTemaId, this.temaForm).subscribe({
        next: () => {
          this.cargarTemas(this.curso.id_curso);
          this.toggleTemaForm();
          alert('Tema actualizado');
        },
        error: (err) => alert('Error al actualizar tema')
      });
    } else {
      const nuevoTema = { ...this.temaForm, id_curso: this.curso.id_curso };
      this.cursoService.crearTema(nuevoTema).subscribe({
        next: () => {
          this.cargarTemas(this.curso.id_curso);
          this.toggleTemaForm();
          alert('Tema agregado');
        },
        error: (err) => alert('Error al crear tema')
      });
    }
  }

  prepararEdicionTema(tema: any) {
    this.temaForm = { titulo: tema.titulo, contenido: tema.contenido, orden: tema.orden };
    this.isEditingTema = true;
    this.currentTemaId = tema.id_tema;
    this.showTemaForm = true;
  }

  eliminarTema(id: string) {
    if (confirm('¿Eliminar este tema?')) {
      this.cursoService.eliminarTema(id).subscribe({
        next: () => {
          if (this.curso) this.cargarTemas(this.curso.id_curso);
          alert('Tema eliminado');
        },
        error: (err) => alert('Error al eliminar tema')
      });
    }
  }
}
