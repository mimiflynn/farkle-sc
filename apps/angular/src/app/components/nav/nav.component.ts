import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'fsc-nav',
    standalone: false,
    templateUrl: './nav.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./nav.component.scss'],
})
export class NavComponent {}
