import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { cursosRoutes } from './cursos-routing-module';

@NgModule({
  imports: [
    RouterModule.forChild(cursosRoutes)
  ]
})
export class CursosModule {}
