import { Service } from '@angular/core';

@Service()
export class Login {
  doLogin() {
    localStorage.setItem('token', '123456');
  }

  doLogout() {
    localStorage.clear();
  }
}
