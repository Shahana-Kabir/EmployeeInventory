import { Component, OnInit } from '@angular/core';
import { Employee } from '../../models/employee';
import { EmployeeService } from '../employee.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'emplyee-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './emplyee-table.component.html',
  styleUrls: ['./emplyee-table.component.css']
})
export class EmplyeeTableComponent implements OnInit {

  employees: Employee[] = [];

  constructor (private employeeService: EmployeeService, private router: Router){}


  ngOnInit(){
    this.employeeService.getEmployees().subscribe((data: Employee[])=>{
      this.employees = data;
      console.log(data);
    })
      
    }

    deleteEmployee(id: number): void {
      this.employeeService.deleteEmployee(id).subscribe(
        {
          next: (response)=> {
            this.employees = this.employees.filter(e=> e.id !== id);

          },
          error: (err) => {
            console.error('Error deleting employee', err);
          }
        }
      )
    }

    editEmployee(id: number): void {
      this.router.navigate(['/edit', id])

    }

}
function ngOnInit() {
  throw new Error('Function not implemented.');
}

