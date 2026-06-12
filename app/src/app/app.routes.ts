import { Routes } from '@angular/router';
import { BooksListComponent } from './components/books-list/books-list.component';
import { BookDetailComponent } from './components/book-detail/book-detail.component';
import { BookFormComponent } from './components/book-form/book-form.component';
import { AnnotationsPageComponent } from './components/annotations/annotations-page.component';
import { MilestonesPageComponent } from './components/milestones-page/milestones-page.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/books',
    pathMatch: 'full'
  },
  {
    path: 'books',
    children: [
      {
        path: '',
        component: BooksListComponent
      },
      {
        path: 'new',
        component: BookFormComponent
      },
      {
        path: ':id',
        component: BookDetailComponent
      },
      {
        path: ':id/edit',
        component: BookFormComponent
      }
    ]
  },
  {
    path: 'milestone',
    component: MilestonesPageComponent
  },
  {
    path: 'annotations',
    children: [
      {
        path: '',
        component: AnnotationsPageComponent
      },
      {
        path: 'new',
        component: AnnotationsPageComponent
      },
      {
        path: ':id',
        component: AnnotationsPageComponent
      },
      {
        path: ':id/edit',
        component: AnnotationsPageComponent
      }
    ]
  },
  {
    path: '**',
    redirectTo: '/books'
  }
];
