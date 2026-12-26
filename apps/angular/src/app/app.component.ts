import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'fsc-root',
    standalone: false,
    templateUrl: './app.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./app.component.scss'],
})
export class AppComponent {
    showReference = false;
}
