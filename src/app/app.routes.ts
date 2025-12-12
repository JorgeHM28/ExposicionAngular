import { Routes } from '@angular/router';
import { Home } from './pages/home';
import { Perfil } from './pages/perfil';
import { AuthGuard } from './guards/auth-guard';

/**
 * CONFIGURACIÓN DE RUTAS PRINCIPALES
 * 
 * Este archivo define todas las rutas de la aplicación.
 * 
 * Estructura de una ruta:
 * {
 *   path: 'url-en-navegador',    // La URL que el usuario ve
 *   component: MiComponente,      // Componente que se muestra
 *   canActivate: [MiGuard],       // Guard que protege la entrada (opcional)
 *   loadChildren: () => ...       // Para lazy loading (opcional)
 * }
 */
export const routes: Routes = [
  // RUTA POR DEFECTO: Cuando el usuario va a la raíz (/), redirige a /home
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  // RUTA SIMPLE: Muestra el componente Home cuando el usuario va a /home
  { path: 'home', component: Home },

  // RUTA PROTEGIDA CON GUARD (CanActivate):
  // - Cuando el usuario intenta ir a /perfil
  // - Angular ejecuta AuthGuard.canActivate()
  // - Si retorna true: permite el acceso
  // - Si retorna false: bloquea y redirige
  { path: 'perfil', component: Perfil, canActivate: [AuthGuard] },

  // LAZY LOADING DE RUTAS:
  // - En lugar de cargar el módulo de cursos al inicio
  // - Solo lo carga cuando el usuario navega a /cursos
  // - Esto mejora el rendimiento inicial de la app
  // - loadChildren es una función que importa el módulo dinámicamente
  {
    path: 'cursos',
    loadChildren: () => import('./modules/cursos/cursos.routes')
      .then(m => m.cursosRoutes)  // Retorna las rutas hijas del módulo
  },

  // RUTA COMODÍN: Cualquier ruta que no coincida con las anteriores
  // redirige a /home (útil para páginas 404)
  { path: '**', redirectTo: 'home' }
];
