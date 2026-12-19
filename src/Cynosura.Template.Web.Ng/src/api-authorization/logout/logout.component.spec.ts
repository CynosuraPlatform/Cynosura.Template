import { AuthorizeService } from '../authorize.service';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { LogoutActions } from '../api-authorization.constants';
import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { LogoutComponent } from './logout.component';

describe('LogoutComponent', () => {
  let component: LogoutComponent;
  let fixture: ComponentFixture<LogoutComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: AuthorizeService, useValue: {} },
        { provide: ActivatedRoute, useValue: {
          snapshot: {
            url: [{ path: 'authentication' }, { path: LogoutActions.LoggedOut }],
            queryParamMap: convertToParamMap({})
          }
        } }
      ],
      declarations: [ LogoutComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LogoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
