
import { Routes } from '@angular/router';
import { Home } from './home/home';
import { ProductDetail } from './product-detail/product-detail';
import { Register } from './auth/register/register/register';
import { Login} from './auth/login/login/login';
export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'product/:id',
    component: ProductDetail,
  },
  {
    path: 'register',
    component: Register,
  },
   {
    path: 'login',
    component: Login,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
