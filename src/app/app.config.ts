import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import { provideToastr } from 'ngx-toastr';
import { provideSignalFormsConfig } from '@angular/forms/signals';
import { NG_STATUS_CLASSES } from '@angular/forms/signals/compat';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './auth/interceptor/auth-interceptor';
import { LOGGER_TOKEN } from './providers/tokens/logger.token';
import { LoggerFactory } from './providers/factories/logger.factory';
import { LoggerService } from './services/logger.service';
import { CvService } from './cv/services/cv.service';
import { APP_CONST } from './config/const.config';
import { FakeCvService } from './cv/services/fake-cv.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    provideToastr(),
    provideSignalFormsConfig({
      classes: NG_STATUS_CLASSES
    }),
    provideHttpClient(withInterceptors([
      authInterceptor
    ])),
    {
      provide: CvService,
      useClass: APP_CONST.env == 'prod' ? CvService : FakeCvService
    }
  ],
};
