import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {ComponenteAComponent} from './actividad1/componente-a/componente-a.component';
import {ComponenteBComponent} from './actividad1/componente-b/componente-b.component';
import {PostsComponent} from './actividad2/posts/posts.component';
import {ComponenteXComponent} from './actividad3/componente-x/componente-x.component';
import {ComponenteYComponent} from './actividad3/componente-y/componente-y.component';
import {CalculadoraComponent} from './actividad5/calculadora/calculadora.component';
import {LoginComponent} from './actividad4/login.component/login.component';

export const routes: Routes = [
  { path: '', redirectTo: 'componente-a', pathMatch: 'full' },
  { path: 'componente-a', component: ComponenteAComponent},
  { path: 'componente-b', component: ComponenteBComponent},
  { path: 'posts', component: PostsComponent},
  { path: 'componente-x', component: ComponenteXComponent},
  { path: 'componente-y', component: ComponenteYComponent},
  { path: 'login', component: LoginComponent},
  { path: 'calculadora', component: CalculadoraComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})

export class Actividad1Module {}
