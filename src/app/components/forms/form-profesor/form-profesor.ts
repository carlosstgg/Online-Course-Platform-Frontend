import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CursoService } from '../../../services/curso';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form-profesor',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './form-profesor.html',
  styleUrl: './form-profesor.scss',
})
export class FormProfesor implements OnInit {
  profesorForm: FormGroup;
  isEditing: boolean = false;
  profesorId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private cursoService: CursoService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.profesorForm = this.fb.group({
      nombre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      biografia: ['']
    });
  }

  ngOnInit(): void {
    this.profesorId = this.route.snapshot.paramMap.get('id');
    if (this.profesorId) {
      this.isEditing = true;
      this.cargarDatosProfesor(this.profesorId);
    }
  }

  cargarDatosProfesor(id: string) {
    this.cursoService.obtenerProfesor(id).subscribe({
      next: (data) => {
        this.profesorForm.patchValue(data);
      },
      error: (err) => {
        console.error('Error al cargar profesor', err);
        alert('Error al cargar los datos del profesor');
        this.router.navigate(['/profesores']);
      }
    });
  }

  onSubmit() {
    if (this.profesorForm.valid) {
      if (this.isEditing && this.profesorId) {
        this.cursoService.actualizarProfesor(this.profesorId, this.profesorForm.value).subscribe({
          next: (res) => {
            console.log('Profesor actualizado', res);
            alert('Profesor actualizado exitosamente');
            this.router.navigate(['/profesores']);
          },
          error: (err) => {
            console.error('Error al actualizar profesor', err);
            alert('Error al actualizar profesor');
          }
        });
      } else {
        this.cursoService.registrarProfesor(this.profesorForm.value).subscribe({
          next: (res) => {
            console.log('Profesor registrado', res);
            alert('Profesor registrado exitosamente');
            this.router.navigate(['/profesores']);
          },
          error: (err) => {
            console.error('Error al registrar profesor', err);
            alert('Error al registrar profesor');
          }
        });
      }
    }
  }
}
