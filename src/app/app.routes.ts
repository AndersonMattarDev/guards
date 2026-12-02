import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { SobreComponent } from './components/sobre/sobre';
import { ProdutosComponent } from './components/produtos/produtos';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'sobre',
    component: SobreComponent,
  },
  {
    path: 'produtos',
    component: ProdutosComponent,
  },
];
