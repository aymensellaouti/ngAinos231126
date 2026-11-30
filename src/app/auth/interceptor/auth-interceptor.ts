import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../service/auth.service';
import { APP_CONST } from '../../config/const.config';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);

  if (authService.isAuthenticated()) {
  const token = localStorage.getItem(APP_CONST.token);
    //const params = new HttpParams().set(APP_CONST.tokenParamName, token ?? '');
    //const headers = new HttpHeaders().set(APP_CONST.authHeadersName, token ?? '');

    const newReq = req.clone({
      setHeaders: {
        [APP_CONST.authHeadersName]:localStorage.getItem(APP_CONST.token) ?? ''
      }
    });
    return next(newReq);
  }

  return next(req);
};
