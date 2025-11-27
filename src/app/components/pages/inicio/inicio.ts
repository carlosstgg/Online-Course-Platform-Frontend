import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CursoService } from '../../../services/curso';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './inicio.html',
  styleUrl: './inicio.scss',
})
export class Inicio implements OnInit {
  profesores: any[] = [];
  loading: boolean = true;


  constructor(
    private cursoService: CursoService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.obtenerProfesores();
  }

  obtenerProfesores() {
    this.loading = true;
    this.cursoService.obtenerProfesores().subscribe({
      next: (data) => {
        if (Array.isArray(data)) {
          this.profesores = data;
        } else {
          this.profesores = [];
          console.warn('Formato de profesores incorrecto', data);
        }
        this.loading = false;
        this.cdr.detectChanges();
        console.log('Profesores cargados:', this.profesores);
      },
      error: (err) => {
        console.error('Error al obtener profesores', err);
        this.profesores = [];
        this.loading = false;
        this.cdr.detectChanges();

      }
    });
  }
}
