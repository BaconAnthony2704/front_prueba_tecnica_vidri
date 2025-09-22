import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormularioPoderComponent } from './formulario-poder.component';

describe('FormularioPoderComponent', () => {
  let component: FormularioPoderComponent;
  let fixture: ComponentFixture<FormularioPoderComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FormularioPoderComponent]
    });
    fixture = TestBed.createComponent(FormularioPoderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
