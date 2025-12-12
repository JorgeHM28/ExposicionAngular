import { Injectable } from '@angular/core';
import { Curso } from '../../../models/curso.model';

@Injectable({ providedIn: 'root' })
export class CursosService {

  private cursos: Curso[] = [
    {
      id: 1,
      nombre: 'Desarrollo Web Full Stack',
      descripcion: 'Aprende a crear aplicaciones web completas desde cero. Domina HTML, CSS, JavaScript, y frameworks modernos para construir sitios web profesionales.',
      instructor: 'María González',
      duracion: 120,
      nivel: 'Intermedio',
      precio: 299.99,
      categoria: 'Desarrollo Web',
      calificacion: 4.8,
      estudiantes: 1250
    },
    {
      id: 2,
      nombre: 'JavaScript Moderno: ES6+',
      descripcion: 'Domina las características modernas de JavaScript incluyendo async/await, promesas, destructuring, y todas las nuevas funcionalidades de ES6 en adelante.',
      instructor: 'Carlos Ramírez',
      duracion: 80,
      nivel: 'Principiante',
      precio: 199.99,
      categoria: 'Programación',
      calificacion: 4.9,
      estudiantes: 2100
    },
    {
      id: 3,
      nombre: 'React.js Avanzado',
      descripcion: 'Profundiza en React con hooks avanzados, context API, optimización de rendimiento, y mejores prácticas para aplicaciones empresariales.',
      instructor: 'Ana Martínez',
      duracion: 100,
      nivel: 'Avanzado',
      precio: 349.99,
      categoria: 'Frontend',
      calificacion: 4.7,
      estudiantes: 890
    },
    {
      id: 4,
      nombre: 'Node.js y Express',
      descripcion: 'Aprende a crear servidores y APIs robustas con Node.js y Express. Incluye autenticación, bases de datos, y despliegue en producción.',
      instructor: 'Luis Fernández',
      duracion: 90,
      nivel: 'Intermedio',
      precio: 279.99,
      categoria: 'Backend',
      calificacion: 4.6,
      estudiantes: 1450
    },
    {
      id: 5,
      nombre: 'Diseño UI/UX con Figma',
      descripcion: 'Crea diseños profesionales e interfaces de usuario atractivas. Aprende principios de diseño, prototyping, y herramientas modernas de diseño.',
      instructor: 'Sofia López',
      duracion: 60,
      nivel: 'Principiante',
      precio: 179.99,
      categoria: 'Diseño',
      calificacion: 4.8,
      estudiantes: 3200
    },
    {
      id: 6,
      nombre: 'Python para Ciencia de Datos',
      descripcion: 'Analiza datos, crea visualizaciones impactantes y construye modelos de machine learning con Python, pandas, numpy y scikit-learn.',
      instructor: 'Diego Herrera',
      duracion: 150,
      nivel: 'Intermedio',
      precio: 399.99,
      categoria: 'Ciencia de Datos',
      calificacion: 4.9,
      estudiantes: 1850
    }
  ];

  getCursos() {
    return this.cursos;
  }

  getCursoById(id: number): Curso | undefined {
    return this.cursos.find(c => c.id === id);
  }

  agregarCurso(curso: Partial<Curso>) {
    const nuevoCurso: Curso = {
      id: Date.now(),
      nombre: curso.nombre || '',
      descripcion: curso.descripcion || '',
      instructor: curso.instructor || 'Instructor',
      duracion: curso.duracion || 40,
      nivel: curso.nivel || 'Principiante',
      precio: curso.precio || 99.99,
      categoria: curso.categoria || 'General',
      calificacion: 0,
      estudiantes: 0
    };
    this.cursos.push(nuevoCurso);
    return nuevoCurso;
  }
}
