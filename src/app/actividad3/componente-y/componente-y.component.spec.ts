import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponenteYComponent } from './componente-y.component';

describe('ComponenteYComponent', () => {
  let component: ComponenteYComponent;
  let fixture: ComponentFixture<ComponenteYComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponenteYComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComponenteYComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
