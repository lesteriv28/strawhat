import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Ships } from './components/ships/ships';
import { Companies } from './components/companies/companies';
import { Ports } from './components/ports/ports'
import { DockLog } from './services/docklogs';
import { DockLogs } from './components/docklogs/docklogs';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', redirectTo: 'ships', pathMatch: 'full' },
      { path: 'ships', component: Ships },
      { path: 'companies', component: Companies },
      { path: 'ports', component: Ports },
      { path: 'logs', component: DockLogs }

    ]
  }
];
