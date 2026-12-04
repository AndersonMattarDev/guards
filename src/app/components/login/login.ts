import { Component } from '@angular/core';
import { Login } from '../../services/login.service';

@Component({
  imports: [],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class LoginComponent {
  constructor(private loginService: Login) {}

  logar() {
    this.loginService.doLogin();
  }

  deslogar() {
    this.loginService.doLogout();
  }
}
