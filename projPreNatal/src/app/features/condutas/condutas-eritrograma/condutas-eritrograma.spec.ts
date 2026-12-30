import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CondutasEritrograma } from './condutas-eritrograma';

describe('CondutasEritrograma', () => {
  let component: CondutasEritrograma;
  let fixture: ComponentFixture<CondutasEritrograma>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CondutasEritrograma]
    })
      .compileComponents();

    fixture = TestBed.createComponent(CondutasEritrograma);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
