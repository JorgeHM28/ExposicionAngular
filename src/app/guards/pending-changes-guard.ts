import { Injectable } from '@angular/core';
import { CanDeactivate } from '@angular/router';

/**
 * Interface que deben implementar los componentes que usen este guard.
 * Define un contrato: el componente debe tener el método hayCambiosSinGuardar()
 */
export interface TieneCambiosPendientes {
  hayCambiosSinGuardar(): boolean;
}

/**
 * GUARD: CanDeactivate
 * 
 * Este guard protege la SALIDA de una ruta.
 * Se ejecuta cuando el usuario intenta SALIR de la ruta protegida.
 * 
 * ¿Cómo funciona?
 * 1. Usuario está en una ruta protegida (ej: /cursos/nuevo)
 * 2. Usuario intenta salir (navegar a otra página, cerrar pestaña, etc.)
 * 3. Angular ejecuta canDeactivate() ANTES de permitir la salida
 * 4. Si retorna true: permite salir
 * 5. Si retorna false: bloquea la salida
 * 
 * Uso en rutas:
 * { path: 'nuevo', component: NuevoCurso, canDeactivate: [PendingChangesGuard] }
 * 
 * El componente debe implementar TieneCambiosPendientes:
 * export class NuevoCurso implements TieneCambiosPendientes {
 *   hayCambiosSinGuardar(): boolean { ... }
 * }
 */
@Injectable({ providedIn: 'root' })
export class PendingChangesGuard implements CanDeactivate<TieneCambiosPendientes> {

  /**
   * Método requerido por la interfaz CanDeactivate
   * Recibe el componente como parámetro para poder verificar su estado
   * Retorna true si permite salir, false si lo bloquea
   */
  canDeactivate(component: TieneCambiosPendientes): boolean {
    // Verificar si el componente tiene cambios sin guardar
    if (component.hayCambiosSinGuardar()) {
      // Preguntar al usuario si está seguro de salir
      // confirm() retorna true si el usuario acepta, false si cancela
      return confirm('Tienes cambios sin guardar. ¿Seguro que quieres salir?');
    }
    
    // ✅ No hay cambios pendientes → PERMITIR salir
    return true;
  }
}
