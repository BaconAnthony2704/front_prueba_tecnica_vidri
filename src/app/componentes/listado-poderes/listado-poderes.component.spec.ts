import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListadoPoderesComponent } from './listado-poderes.component';

describe('ListadoPoderesComponent', () => {
  let component: ListadoPoderesComponent;
  let fixture: ComponentFixture<ListadoPoderesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ListadoPoderesComponent]
    });
    fixture = TestBed.createComponent(ListadoPoderesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
