import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { HomeAdmin } from './dashboard/home/home';
import { ContactAdmin } from './dashboard/contact/contact';
import { AboutAdmin } from './dashboard/about/about';
import { EducationAdmin } from './dashboard/education/education';
import { ProjectsAdmin } from './dashboard/projects/projects';
import { About } from './layout/about/about';
import { Layout } from './layout/layout';
import { Home } from './layout/home/home';
import { Contact } from './layout/contact/contact';
import { Education } from './layout/education/education';
import { ProjectsUser } from './layout/projects/projects';
export const routes: Routes = [
  {
    path: 'dashboard',
    component: Dashboard,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: HomeAdmin },
      { path: 'about', component: AboutAdmin },
      { path: 'contact', component: ContactAdmin },
      { path: 'education', component: EducationAdmin },
      { path: 'projects', component: ProjectsAdmin },
    ],
  },
  {
    path: 'layout',
    component: Layout,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: Home },
      { path: 'about', component: About },
      { path: 'contact', component: Contact },
      { path: 'education', component: Education },
      { path: 'projects', component: ProjectsUser },
    ],
  },
];
