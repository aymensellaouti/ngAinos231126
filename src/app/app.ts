import { Component, inject } from '@angular/core';

import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';

import { LOGGER_TOKEN } from './providers/tokens/logger.token';
import { LoggerService } from './services/logger.service';

@Component({
  // Tout ce dont j'ai besoin dans la vue
  imports: [RouterOutlet, Navbar],
  // Comment appeler mon composant
  selector: 'app-root',
  // mon css
  styleUrl: './app.css',
  // mon fichier html (ma vue)
  templateUrl: './app.html',
})
export class App {
  loggerServices = inject(LOGGER_TOKEN);
  constructor() {
    this.loggerServices.forEach((loggerService) => loggerService.log('cc'));
  }
}
