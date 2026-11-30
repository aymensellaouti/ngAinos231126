import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HotCold } from './hot-cold';

describe('HotCold', () => {
  let component: HotCold;
  let fixture: ComponentFixture<HotCold>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HotCold],
    }).compileComponents();

    fixture = TestBed.createComponent(HotCold);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
