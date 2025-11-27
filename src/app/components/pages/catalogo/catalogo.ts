import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CursoService } from '../../../services/curso';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.scss',
})
export class Catalogo implements OnInit {
  cursos: any[] = [];
  loading: boolean = true;

  constructor(
    private cursoService: CursoService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarCursos();
  }

  cargarCursos() {
    this.loading = true;
    this.cursoService.obtenerCursos().subscribe({
      next: (data) => {
        if (Array.isArray(data)) {
          this.cursos = data;
        } else if (data && typeof data === 'object' && 'length' in data) {
          this.cursos = Array.from(data as any);
        } else {
          console.warn('Respuesta inesperada de cursos:', data);
          this.cursos = [];
        }
        this.loading = false;
        this.cdr.detectChanges(); // Force update
        console.log('Cursos cargados:', this.cursos);
      },
      error: (err) => {
        console.error('Error al cargar cursos', err);
        this.cursos = [];
        this.loading = false;
        this.cdr.detectChanges(); // Force update

      }
    });
  }
}
