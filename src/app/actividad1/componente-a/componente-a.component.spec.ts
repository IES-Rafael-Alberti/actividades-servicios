import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponenteAComponent } from './componente-a.component';

describe('ComponenteAComponent', () => {
  let component: ComponenteAComponent;
  let fixture: ComponentFixture<ComponenteAComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponenteAComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComponenteAComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
