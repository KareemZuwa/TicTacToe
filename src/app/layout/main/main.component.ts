import { Component, ChangeDetectionStrategy } from '@angular/core';
import { AppPlayer } from '../../components/player/player.component';
import { AppBoard } from '../../components/board/board.component';

@Component({
  selector: 'app-main',
  imports: [AppPlayer, AppBoard],
  templateUrl: './main.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './main.component.css',
})
export class AppMain {}
