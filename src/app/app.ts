import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PiedPage } from './components/pied-page/pied-page';
import { EnTete } from './components/en-tete/en-tete';

@Component({
  imports: [RouterOutlet, PiedPage,EnTete],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('eventhub');
}
