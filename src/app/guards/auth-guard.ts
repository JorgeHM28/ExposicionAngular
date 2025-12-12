import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth';

/**
 * GUARD: CanActivate
 * 
 * Este guard protege la ENTRADA a una ruta.
 * Se ejecuta ANTES de que el usuario entre a la ruta protegida.
 * 
 * ¿Cómo funciona?
 * 1. Usuario intenta navegar a una ruta protegida (ej: /perfil)
 * 2. Angular ejecuta canActivate() ANTES de cargar el componente
 * 3. Si retorna true: permite el acceso y carga el componente
 * 4. Si retorna false: bloquea el acceso y redirige
 * 
 * Uso en rutas:
 * { path: 'perfil', component: Perfil, canActivate: [AuthGuard] }
 */
@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {

  constructor(
    private auth: AuthService,    // Servicio que verifica si el usuario está logueado
    private router: Router         // Para redirigir si no tiene permiso
  ) {}

  /**
   * Método requerido por la interfaz CanActivate
   * Retorna true si permite el acceso, false si lo bloquea
   */
  canActivate(): boolean {
    // Verificar si el usuario está autenticado
    if (this.auth.estaLogueado()) {
      return true;  // ✅ Usuario autenticado → PERMITIR acceso
    }

    // ❌ Usuario NO autenticado → BLOQUEAR acceso
    alert('No tienes permiso para entrar');
    this.router.navigate(['/home']);  // Redirigir a la página de inicio
    return false;  // Bloquear el acceso a la ruta
  }
}
