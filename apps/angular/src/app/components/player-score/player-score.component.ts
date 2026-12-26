import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { Player, Scorecard } from '@fsc/types';

@Component({
    selector: 'fsc-player-score',
    standalone: false,
    templateUrl: './player-score.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./player-score.component.scss'],
})
export class PlayerScoreComponent {
    @Input() player: Player = '';
    @Input() scorecard: Scorecard;
    @Input() isCurrentPlayer = false;
    @Input() isLeader = false;
}
