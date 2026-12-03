import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { SobreComponent } from './components/sobre/sobre';
import { ProdutosComponent } from './components/produtos/produtos';
import { LoginComponent } from './components/login/login';
import { AuthGuard } from './guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    pathMatch: 'full',
  },
  {
    path: 'sobre',
    component: SobreComponent,
  },
  {
    path: 'produtos',
    component: ProdutosComponent,
    canActivate: [AuthGuard],
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
