import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BoodAdd } from './bood-add';

describe('BoodAdd', () => {
  let component: BoodAdd;
  let fixture: ComponentFixture<BoodAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BoodAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BoodAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
