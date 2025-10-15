import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Ships } from './components/ships/ships';
import { Companies } from './components/companies/companies';
import { Ports } from './components/ports/ports'
import { DockLog } from './services/docklogs';
import { DockLogs } from './components/docklogs/docklogs';
import { Home } from './components/home/home'

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: Home},
      { path: 'ships', component: Ships },
      { path: 'companies', component: Companies },
      { path: 'ports', component: Ports },
      { path: 'logs', component: DockLogs }

    ]
  }
];
