import { Component, Input } from '@angular/core';

import { Role } from './role.model';

@Component({
    selector: 'app-roles-show',
    templateUrl: './roles-show.component.html',
    standalone: false
})

export class RolesShowComponent {
  @Input()
  value: Role[];

  constructor() { }
}
