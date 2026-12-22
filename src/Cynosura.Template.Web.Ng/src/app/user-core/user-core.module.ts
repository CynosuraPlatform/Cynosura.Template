import { NgModule } from '@angular/core';

import { CoreModule } from '../core/core.module';

import { LoginsShowComponent } from './logins-show.component';
import { UserService } from './user.service';
import { UserSelectComponent } from './user-select.component';
import { UserShowComponent } from './user-show.component';

@NgModule({
  declarations: [
    UserSelectComponent,
    UserShowComponent,
    LoginsShowComponent
  ],
  imports: [
    CoreModule,
  ],
  providers: [
    UserService
  ],
  exports: [
    UserSelectComponent,
    UserShowComponent,
    LoginsShowComponent
  ]
})
export class UserCoreModule {

}
