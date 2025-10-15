import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Docklogs } from './docklogs';

describe('Docklogs', () => {
  let component: Docklogs;
  let fixture: ComponentFixture<Docklogs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Docklogs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Docklogs);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
