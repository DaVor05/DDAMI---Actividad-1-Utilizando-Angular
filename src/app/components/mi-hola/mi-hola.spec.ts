import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MiHola } from './mi-hola';

describe('MiHola', () => {
  let component: MiHola;
  let fixture: ComponentFixture<MiHola>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MiHola],
    }).compileComponents();

    fixture = TestBed.createComponent(MiHola);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
