import { AuthorizeService } from '../authorize.service';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { LoginActions } from '../api-authorization.constants';
import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { LoginComponent } from './login.component';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: AuthorizeService, useValue: {} },
        { provide: ActivatedRoute, useValue: {
          snapshot: {
            url: [{ path: 'authentication' }, { path: LoginActions.LoginFailed }],
            queryParamMap: convertToParamMap({})
          }
        } }
      ],
      declarations: [ LoginComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
