import { Routes } from '@angular/router';
import { ProjectsComponent } from './components/projects/projects.component';
import { EventsComponent } from './components/events/events.component';
import { AwardsComponent } from './components/awards/awards.component';

export const routes: Routes = [
    { path: '', component: ProjectsComponent }, // Default route
    { path: 'home', component: ProjectsComponent },
    { path: 'certificate', component: EventsComponent },
    { path: 'awards', component: AwardsComponent },
    { path: '**', redirectTo: '' }];
