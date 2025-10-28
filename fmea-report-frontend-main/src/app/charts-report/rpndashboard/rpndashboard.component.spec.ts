import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RPNDashboardComponent } from './rpndashboard.component';

describe('RPNDashboardComponent', () => {
  let component: RPNDashboardComponent;
  let fixture: ComponentFixture<RPNDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RPNDashboardComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RPNDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
