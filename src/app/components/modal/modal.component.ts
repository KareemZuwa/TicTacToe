import {
  Component,
  Input,
  Output,
  EventEmitter,
  ChangeDetectionStrategy,
} from '@angular/core';
import { AppButton } from '../button/button.component';

@Component({
  selector: 'app-modal',
  imports: [AppButton],
  templateUrl: './modal.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./modal.component.css'],
})
export class AppModal {
  @Input() winner: string | null = null;
  @Input() isDraw: boolean = false;
  @Output() resetGame = new EventEmitter<void>();

  onReset(): void {
    this.resetGame.emit();
  }
}
