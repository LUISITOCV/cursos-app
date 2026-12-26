import { Component } from '@angular/core';
import { Curso, TarjetaCurso } from '../tarjeta-curso/tarjeta-curso';

@Component({
  selector: 'app-lista-cursos',
  imports: [TarjetaCurso],
  templateUrl: './lista-cursos.html',
  styleUrl: './lista-cursos.css',
})
export class ListaCursos {
  cursos: Curso[] = [
    { id: 1, nombre: 'Fundamentos de Python', docente: 'Ing. Carla Mendoza', cupos: 5, icono: '🐍' },
    { id: 2, nombre: 'Angular Moderno', docente: 'MSc. Diego Vera', cupos: 3, icono: '🅰️' },
    { id: 3, nombre: 'Bases de Datos SQL', docente: 'Ing. Sofía Paredes', cupos: 0, icono: '🗄️' },
    { id: 4, nombre: 'Estadística Aplicada', docente: 'Dr. Andrés Salazar', cupos: 4, icono: '📊' },
    { id: 5, nombre: 'Git y Control de Versiones', docente: 'Ing. Valeria Ortiz', cupos: 2, icono: '🌿' },
    { id: 6, nombre: 'Introducción a Machine Learning', docente: 'MSc. Mateo León', cupos: 1, icono: '🤖' },
  ];

  inscribirEnCurso(idCurso: number): void {
    const curso = this.cursos.find((c) => c.id === idCurso);
    if (curso && curso.cupos > 0) {
      curso.cupos -= 1;
    }
  }
}