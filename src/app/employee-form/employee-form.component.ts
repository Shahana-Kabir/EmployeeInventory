import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Employee } from '../../models/employee';
import { EmployeeService } from '../employee.service';
import {Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.css']
})
export class EmployeeFormComponent implements OnInit {

  employee: Employee = {
    id: 0,
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    position: ''
  }

  isEditing: boolean = false;

  constructor(
    private employeeService: EmployeeService,
    private router: Router,
    private route: ActivatedRoute
            )
            
            {

  }
  ngOnInit(): void {
    this.route.paramMap.subscribe((result) =>{
      const id = result.get('id')

      if(id){
        this.isEditing = true;
        this.employeeService.getEmployeeById(Number(id)).subscribe({
          next:(result)=> this.employee = result,
          error: (err)=> console.error("error loading", err)
        })
        console.log('is Editing')
      }
    
    });
  }

  onSubmit(): void{
    if (this.isEditing){

      this.employeeService.editEmployee(this.employee).subscribe({
      next: (updated) => {
        console.log('updated', updated);
        this.router.navigate(['/']); // go back to the list
      },
      error: (err) => console.error('update error', err)
    });
    
    }
    else {
    this.employeeService.createEmployee(this.employee).subscribe({
      next: (created) => {
        console.log('created', created);
        this.router.navigate(['/']); // go back to the list
      },
      error: (err) => console.error('create error', err)
    });
    }
   

  }

}
