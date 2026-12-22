import { Component, Input } from '@angular/core';

import { LoginShortModel } from './user.model';

@Component({
  selector: 'app-logins-show',
  templateUrl: './logins-show.component.html',
  standalone: false
})
export class LoginsShowComponent {
  @Input()
  value: LoginShortModel[];
}
