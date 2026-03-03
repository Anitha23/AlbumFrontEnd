import { Routes } from '@angular/router';
import {  SearchComponent } from './components/search/search';
import { Details } from './components/details/details';

export const routes: Routes = [
    { path: '', component: SearchComponent },
    { path: 'details/:title', component: Details }
];



