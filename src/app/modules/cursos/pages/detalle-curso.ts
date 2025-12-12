import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CursosService } from '../services/cursos';
import { NgIf, NgClass } from '@angular/common';
import { Curso } from '../../../models/curso.model';

/**
 * EJEMPLO: Cómo obtener parámetros de ruta
 * 
 * Este componente muestra cómo obtener el parámetro :id de la URL
 * 
 * URL ejemplo: /cursos/detalle/5
 * - La ruta está definida como: { path: 'detalle/:id', component: DetalleCurso }
 * - El parámetro :id tiene el valor "5"
 */
@Component({
  standalone: true,
  imports: [RouterModule, NgIf, NgClass],
  selector: 'detalle-curso',
  templateUrl: './detalle-curso.html',
  styleUrl: './detalle-curso.css'
})
export class DetalleCurso implements OnInit {

  curso: Curso | undefined;

  constructor(
    // ActivatedRoute: Servicio que contiene información de la ruta actual
    // Nos permite obtener parámetros, query params, etc.
    private route: ActivatedRoute,
    private cursosService: CursosService
  ) {}

  ngOnInit() {
    /**
     * OBTENER PARÁMETRO DE RUTA
     * 
     * route.snapshot: Toma una "foto" del estado actual de la ruta
     * paramMap: Mapa que contiene todos los parámetros de la ruta
     * get('id'): Obtiene el valor del parámetro llamado 'id'
     * 
     * Ejemplo:
     * - URL: /cursos/detalle/5
     * - route.snapshot.paramMap.get('id') retorna "5" (string)
     * - Number() convierte el string a número
     */
    const id = Number(this.route.snapshot.paramMap.get('id'));
    
    // Usar el id para buscar el curso en el servicio
    this.curso = this.cursosService.getCursoById(id);
  }

  getNivelClass(nivel: string): string {
    if (nivel === 'Principiante') return 'badge-principiante';
    if (nivel === 'Intermedio') return 'badge-intermedio';
    if (nivel === 'Avanzado') return 'badge-avanzado';
    return '';
  }
}
