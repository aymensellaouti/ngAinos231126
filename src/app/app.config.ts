import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { PreloadAllModules, provideRouter, withComponentInputBinding, withPreloading } from '@angular/router';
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
import { UUID_TOKEN } from './providers/tokens/uuid.token';
import {v4 as uuidV4} from 'uuid';
import { Logger2Service } from './services/logger2.service';
import { Logger3Service } from './services/logger3.service';
import { CustomPreloadingStrategy } from './components/preloadingStrategy/custom.preloading-strategy';
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding(), withPreloading(CustomPreloadingStrategy)),
    provideToastr(),
    provideSignalFormsConfig({
      classes: NG_STATUS_CLASSES,
    }),
    provideHttpClient(withInterceptors([authInterceptor])),
    {
      provide: CvService,
      useClass: APP_CONST.env == 'prod' ? CvService : FakeCvService,
    },
    {
      provide: UUID_TOKEN,
      useValue: uuidV4,
    },
    {
      provide: LOGGER_TOKEN,
      useClass: LoggerService,
      multi: true,
    },
    {
      provide: LOGGER_TOKEN,
      useClass: Logger2Service,
      multi: true,
    },
    {
      provide: LOGGER_TOKEN,
      useClass: Logger3Service,
      multi: true,
    },
  ],
};
