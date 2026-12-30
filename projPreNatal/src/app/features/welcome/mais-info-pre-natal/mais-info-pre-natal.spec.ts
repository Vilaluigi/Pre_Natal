import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MaisInfoPreNatal } from './mais-info-pre-natal';

describe('MaisInfoPreNatal', () => {
  let component: MaisInfoPreNatal;
  let fixture: ComponentFixture<MaisInfoPreNatal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaisInfoPreNatal]
    })
      .compileComponents();

    fixture = TestBed.createComponent(MaisInfoPreNatal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
