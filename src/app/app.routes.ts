import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { CreateMembers } from './pages/create-members/create-members'; 
import { Events } from './pages/events/events';
import { CreateChild } from './pages/create-child/create-child';
import { Project } from './pages/project/project';


export const routes: Routes = [
    { path: '', component: Home},
    { path: 'create-family', component: CreateMembers },
    { path: 'eventos', component: Events },
    { path: 'create-child/:type', component: CreateChild }, 
    { path: 'proyecto', component: Project },

];