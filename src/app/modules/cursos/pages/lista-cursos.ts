import { Component, OnInit } from '@angular/core';
import { CursosService } from '../services/cursos';
import { RouterModule } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';
import { Curso } from '../../../models/curso.model';

@Component({
  standalone: true,
  imports: [RouterModule, NgFor, NgIf],
  selector: 'lista-cursos',
  templateUrl: './lista-cursos.html',
  styleUrl: './lista-cursos.css'
})
export class ListaCursos implements OnInit {

  cursos: Curso[] = [];

  constructor(private cursosService: CursosService) {}

  ngOnInit() {
    this.cursos = this.cursosService.getCursos();
  }
}
