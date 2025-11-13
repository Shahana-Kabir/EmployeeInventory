import { Routes } from '@angular/router';
import { EmplyeeTableComponent } from './emplyee-table/emplyee-table.component';
import { EmployeeFormComponent } from './employee-form/employee-form.component';

export const routes: Routes = [
  { path: '', component: EmplyeeTableComponent },
  { path: 'create', component: EmployeeFormComponent },
  { path: 'edit/:id', component: EmployeeFormComponent },
  { path: 'employees', redirectTo: '', pathMatch: 'full'}
];
