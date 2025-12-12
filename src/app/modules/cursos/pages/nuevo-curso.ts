import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { CursosService } from '../services/cursos';
import { TieneCambiosPendientes } from '../../../guards/pending-changes-guard';
import { NgIf } from '@angular/common';

/**
 * EJEMPLO: Componente que usa CanDeactivate Guard
 * 
 * Este componente implementa TieneCambiosPendientes para que
 * el PendingChangesGuard pueda verificar si hay cambios sin guardar.
 * 
 * Flujo:
 * 1. Usuario escribe algo en el formulario
 * 2. Usuario intenta salir (navegar a otra página)
 * 3. PendingChangesGuard.canDeactivate() se ejecuta
 * 4. Llama a hayCambiosSinGuardar() de este componente
 * 5. Si retorna true: muestra confirmación
 * 6. Si retorna false: permite salir sin preguntar
 */
@Component({
  standalone: true,
  imports: [FormsModule, RouterModule, NgIf],
  selector: 'nuevo-curso',
  templateUrl: './nuevo-curso.html',
  styleUrl: './nuevo-curso.css'
})
export class NuevoCurso implements TieneCambiosPendientes {

  nombre = '';
  guardado = false;

  constructor(
    private cursosService: CursosService,
    private router: Router
  ) {}

  guardar() {
    if (!this.nombre.trim()) {
      return;
    }

    const nuevo = {
      nombre: this.nombre.trim(),
      descripcion: 'Descripción del curso',
      instructor: 'Instructor',
      duracion: 40,
      nivel: 'Principiante' as const,
      precio: 99.99,
      categoria: 'General',
      calificacion: 0,
      estudiantes: 0
    };

    this.cursosService.agregarCurso(nuevo);
    this.guardado = true;
    
    setTimeout(() => {
      this.router.navigate(['/cursos/lista']);
    }, 1500);
  }

  /**
   * MÉTODO REQUERIDO POR TieneCambiosPendientes
   * 
   * Este método es llamado por PendingChangesGuard cuando el usuario
   * intenta salir de la ruta.
   * 
   * Retorna:
   * - true: Hay cambios sin guardar → el guard mostrará confirmación
   * - false: No hay cambios → el guard permitirá salir sin preguntar
   */
  hayCambiosSinGuardar(): boolean {
    // Si hay texto escrito pero no se ha guardado, hay cambios pendientes
    return !this.guardado && this.nombre.trim().length > 0;
  }
}
