import { Routes } from '@angular/router';
import { Inicio } from './components/pages/inicio/inicio';
import { Catalogo } from './components/pages/catalogo/catalogo';
import { FormCurso } from './components/forms/form-curso/form-curso';
import { DetalleCurso } from './components/pages/detalle-curso/detalle-curso';
import { FormProfesor } from './components/forms/form-profesor/form-profesor';
import { ListaProfesores } from './components/pages/lista-profesores/lista-profesores';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'cursos', component: Catalogo },
  { path: 'nuevo-curso', component: FormCurso },
  { path: 'profesores', component: ListaProfesores },
  { path: 'nuevo-profesor', component: FormProfesor },
  { path: 'profesores/editar/:id', component: FormProfesor },
  { path: 'cursos/:id', component: DetalleCurso },
  { path: '**', redirectTo: '' }
];
