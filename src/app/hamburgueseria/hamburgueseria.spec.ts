import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Hamburgueseria } from './hamburgueseria';

describe('Hamburgueseria', () => {
  let component: Hamburgueseria;
  let fixture: ComponentFixture<Hamburgueseria>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Hamburgueseria]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Hamburgueseria);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
