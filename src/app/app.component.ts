import { Component } from '@angular/core';
import { AppHeader } from './layout/header/header.component';
import { AppMain } from './layout/main/main.component';
import { AppFooter } from './layout/footer/footer.component';

@Component({
  selector: 'app-root',
  imports: [AppHeader, AppMain, AppFooter],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title: string = 'TicTacToe';
}
