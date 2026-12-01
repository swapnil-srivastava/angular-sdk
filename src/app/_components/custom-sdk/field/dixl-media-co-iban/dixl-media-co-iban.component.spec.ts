import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { DixlMediaCoIbanComponent } from './dixl-media-co-iban.component';

describe('DixlMediaCoIbanComponent', () => {
  let component: DixlMediaCoIbanComponent;
  let fixture: ComponentFixture<DixlMediaCoIbanComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [DixlMediaCoIbanComponent]
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DixlMediaCoIbanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
