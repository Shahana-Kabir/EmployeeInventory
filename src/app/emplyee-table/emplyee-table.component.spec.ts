import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmplyeeTableComponent } from './emplyee-table.component';

describe('EmplyeeTableComponent', () => {
  let component: EmplyeeTableComponent;
  let fixture: ComponentFixture<EmplyeeTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmplyeeTableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmplyeeTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
