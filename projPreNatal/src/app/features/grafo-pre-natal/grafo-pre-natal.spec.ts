import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GrafoPreNatal } from './grafo-pre-natal';

describe('GrafoPreNatal', () => {
  let component: GrafoPreNatal;
  let fixture: ComponentFixture<GrafoPreNatal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GrafoPreNatal]
    })
      .compileComponents();

    fixture = TestBed.createComponent(GrafoPreNatal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
