import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'fsc-modal',
    standalone: false,
    templateUrl: './modal.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./modal.component.scss'],
})
export class ModalComponent {
    title = 'modal title';
}
