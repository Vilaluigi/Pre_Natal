import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GrafoIndividualPlaquetaria } from './grafo-individual-plaquetaria';

describe('GrafoIndividualPlaquetaria', () => {
  let component: GrafoIndividualPlaquetaria;
  let fixture: ComponentFixture<GrafoIndividualPlaquetaria>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GrafoIndividualPlaquetaria]
    })
      .compileComponents();

    fixture = TestBed.createComponent(GrafoIndividualPlaquetaria);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
