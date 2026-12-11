import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { DixlMediaCoOcktoRedirectComponent } from './dixl-media-co-ockto-redirect.component';

describe('DixlMediaCoOcktoRedirectComponent', () => {
  let component: DixlMediaCoOcktoRedirectComponent;
  let fixture: ComponentFixture<DixlMediaCoOcktoRedirectComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [DixlMediaCoOcktoRedirectComponent]
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DixlMediaCoOcktoRedirectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
