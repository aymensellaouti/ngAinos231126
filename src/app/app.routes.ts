import { Routes } from '@angular/router';

import { authGuard } from './auth/guard/auth-guard';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./components/first/first').then((m) => m.First) },
  { path: 'color', loadComponent: () => import('./components/color/color').then((m) => m.Color) },
  {
    path: 'products',
    loadComponent: () => import('./products/products.component').then((m) => m.ProductsComponent),
  },
  {
    path: 'todo',
    loadComponent: () => import('./todo/todo/todo.component').then((m) => m.TodoComponent),
  },
  {
    path: 'defer',
    loadComponent: () => import('./defer/defer/defer.component').then((m) => m.DeferComponent),
  },
  {
    path: 'todo/detail',
    loadComponent: () => import('./todo/detail-todo/detail-todo').then((m) => m.DetailTodo),
  },
  {
    path: 'weekTodo',
    loadComponent: () =>
      import('./todo/week-todo/week-todo.component').then((m) => m.WeekTodoComponent),
  },
  {
    path: 'cv',
    loadComponent: () => import('./cv/cv-page/cv-page').then((module) => module.CvPage),
    data: {
      preload: true
    }
  },
  { path: 'login', loadComponent: () => import('./auth/login/login').then((m) => m.Login) },
  {
    path: 'cv/add',
    loadComponent: () => import('./cv/add-cv/add-cv').then((m) => m.AddCv),
    canActivate: [authGuard],
  },
  {
    path: 'cv/:id',
    loadComponent: () =>
      import('./cv/details-cv/details-cv.component').then((m) => m.DetailsCvComponent),
  },
  {
    path: 'hello/:name',
    loadComponent: () => import('./components/second/second').then((m) => m.Second),
  },
  { path: '**', loadComponent: () => import('./components/nf404/nf404').then((m) => m.Nf404) },
];
