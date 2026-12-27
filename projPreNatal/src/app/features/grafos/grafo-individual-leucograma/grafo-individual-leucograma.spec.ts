import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GrafoIndividualLeucograma } from './grafo-individual-leucograma';

describe('GrafoIndividualLeucograma', () => {
  let component: GrafoIndividualLeucograma;
  let fixture: ComponentFixture<GrafoIndividualLeucograma>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GrafoIndividualLeucograma]
    })
      .compileComponents();

    fixture = TestBed.createComponent(GrafoIndividualLeucograma);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
