import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CursoService } from '../../../services/curso';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form-curso',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './form-curso.html',
  styleUrl: './form-curso.scss',
})
export class FormCurso implements OnInit {
  cursoForm: FormGroup;
  profesores: any[] = [];

  constructor(
    private fb: FormBuilder,
    private cursoService: CursoService,
    private router: Router
  ) {
    this.cursoForm = this.fb.group({
      titulo: ['', Validators.required],
      descripcion: ['', Validators.required],
      id_profesor: ['', Validators.required],
      precio: ['', [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    this.cargarProfesores();
  }

  cargarProfesores() {
    this.cursoService.obtenerProfesores().subscribe({
      next: (data) => {
        this.profesores = data;
      },
      error: (err) => {
        console.error('Error al cargar profesores', err);
      }
    });
  }

  onSubmit() {
    if (this.cursoForm.valid) {
      this.cursoService.registrarCurso(this.cursoForm.value).subscribe({
        next: (res) => {
          console.log('Curso registrado', res);
          alert('Curso registrado exitosamente');
          this.router.navigate(['/cursos']);
        },
        error: (err) => {
          console.error('Error al registrar curso', err);
          alert('Error al registrar curso');
        }
      });
    }
  }
}
