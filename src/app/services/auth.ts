import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private logeado = false;

  login() {
    this.logeado = true;
  }

  logout() {
    this.logeado = false;
  }

  estaLogueado(): boolean {
    return this.logeado;
  }
}
