import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmplyeeTableComponent } from './emplyee-table/emplyee-table.component';
import { RouterOutlet, RouterModule, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html'
})
export class AppComponent {}
