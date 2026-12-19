import { Component, Input } from '@angular/core';

@Component({
    selector: 'app-bool-view',
    templateUrl: './bool.view.component.html',
    standalone: false
})
export class BoolViewComponent {
  @Input()
  value: boolean;
}
