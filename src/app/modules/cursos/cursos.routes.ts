import { Routes } from '@angular/router';
import { ListaCursos } from './pages/lista-cursos';
import { DetalleCurso } from './pages/detalle-curso';
import { NuevoCurso } from './pages/nuevo-curso';
import { PendingChangesGuard } from '../../guards/pending-changes-guard';

/**
 * RUTAS HIJAS Y PARÁMETROS
 * 
 * Este archivo define las rutas hijas del módulo de cursos.
 * Estas rutas se cargan cuando el usuario navega a /cursos
 * 
 * RUTAS HIJAS:
 * - Son rutas que están dentro de una ruta padre
 * - La ruta padre es /cursos (definida en app.routes.ts)
 * - Las rutas hijas se concatenan: /cursos + /lista = /cursos/lista
 * 
 * PARÁMETROS DE RUTA:
 * - Se definen con :nombre (ej: :id)
 * - Permiten pasar datos dinámicos en la URL
 * - Se obtienen con ActivatedRoute en el componente
 */
export const cursosRoutes: Routes = [
  // Cuando el usuario va a /cursos, redirige automáticamente a /cursos/lista
  { path: '', redirectTo: 'lista', pathMatch: 'full' },
  
  // RUTA HIJA SIMPLE: /cursos/lista
  { path: 'lista', component: ListaCursos },
  
  // RUTA HIJA CON PARÁMETRO: /cursos/detalle/:id
  // El :id es un parámetro dinámico
  // Ejemplos:
  //   /cursos/detalle/1  → id = "1"
  //   /cursos/detalle/5  → id = "5"
  //   /cursos/detalle/123 → id = "123"
  // 
  // Para obtener el parámetro en el componente:
  //   const id = this.route.snapshot.paramMap.get('id');
  { path: 'detalle/:id', component: DetalleCurso },
  
  // RUTA HIJA PROTEGIDA CON GUARD (CanDeactivate):
  // - Cuando el usuario intenta SALIR de /cursos/nuevo
  // - Angular ejecuta PendingChangesGuard.canDeactivate()
  // - Si hay cambios sin guardar, pregunta al usuario
  // - Si el usuario confirma, permite salir
  // - Si el usuario cancela, bloquea la salida
  { path: 'nuevo', component: NuevoCurso, canDeactivate: [PendingChangesGuard] }
];
