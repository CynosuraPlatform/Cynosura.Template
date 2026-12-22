import { Location } from '@angular/common';
import { Directive, HostListener, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Directive({
  selector: 'tr[appRowLink]',
  standalone: false,
  host: { tabindex: '0' }
})
export class RowLinkDirective {
  @Input() appRowLink!: readonly any[];

  constructor(private router: Router, private route: ActivatedRoute, private location: Location) {}

  @HostListener('click', ['$event'])
  onClick(event: MouseEvent): void {
    const url = this.router.createUrlTree(this.appRowLink, { relativeTo: this.route });
    if (event.ctrlKey || event.metaKey) {
      window.open(this.location.prepareExternalUrl(this.router.serializeUrl(url)), '_blank', 'noopener');
    } else {
      void this.router.navigateByUrl(url);
    }
  }
}
