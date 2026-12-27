import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GrafoIndividualEritrograma } from './grafo-individual-eritrograma';

describe('GrafoIndividualEritrograma', () => {
  let component: GrafoIndividualEritrograma;
  let fixture: ComponentFixture<GrafoIndividualEritrograma>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GrafoIndividualEritrograma]
    })
      .compileComponents();

    fixture = TestBed.createComponent(GrafoIndividualEritrograma);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
