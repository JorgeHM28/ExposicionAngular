export interface Curso {
  id: number;
  nombre: string;
  descripcion: string;
  instructor: string;
  duracion: number; // en horas
  nivel: 'Principiante' | 'Intermedio' | 'Avanzado';
  precio: number;
  categoria: string;
  imagen?: string;
  calificacion: number;
  estudiantes: number;
}

