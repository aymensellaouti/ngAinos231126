import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetailTodo } from './detail-todo';

describe('DetailTodo', () => {
  let component: DetailTodo;
  let fixture: ComponentFixture<DetailTodo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailTodo],
    }).compileComponents();

    fixture = TestBed.createComponent(DetailTodo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
