import { Routes } from '@angular/router';
import { ListaCursos } from './pages/lista-cursos';
import { DetalleCurso } from './pages/detalle-curso';
import { NuevoCurso } from './pages/nuevo-curso';
import { PendingChangesGuard } from '../../guards/pending-changes-guard';

export const cursosRoutes: Routes = [
  { path: '', redirectTo: 'lista', pathMatch: 'full' },
  { path: 'lista', component: ListaCursos },
  { path: 'detalle/:id', component: DetalleCurso },
  { path: 'nuevo', component: NuevoCurso, canDeactivate: [PendingChangesGuard] }
];

