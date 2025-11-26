import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponenteXComponent } from './componente-x.component';

describe('ComponenteXComponent', () => {
  let component: ComponenteXComponent;
  let fixture: ComponentFixture<ComponenteXComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponenteXComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComponenteXComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
