import { Component, EventEmitter, Input, Output } from '@angular/core';

export interface Curso {
  id: number;
  nombre: string;
  docente: string;
  cupos: number;
  icono: string;
}

@Component({
  selector: 'app-tarjeta-curso',
  imports: [],
  templateUrl: './tarjeta-curso.html',
  styleUrl: './tarjeta-curso.css',
})
export class TarjetaCurso {
  @Input({ required: true }) curso!: Curso;
  @Output() inscribir = new EventEmitter<number>();

  onInscribirse(): void {
    if (this.curso.cupos > 0) {
      this.inscribir.emit(this.curso.id);
    }
  }
}