import { HttpClient } from '@angular/common/http';
import { computed, inject, Service } from '@angular/core';
import { BehaviorSubject, Observable, Subject, tap } from 'rxjs';
import { APP_API } from '../../config/api.config';
import { APP_CONST } from '../../config/const.config';
import { CredentialsDto } from '../dto/credentials.dto';
import { LoginResponseDto } from '../dto/login-response.dto';

@Service()
export class AuthService {
  httpClient = inject(HttpClient);
  isLoggedIn$ = new BehaviorSubject<boolean>(false);
  isLoggedOut$ = new BehaviorSubject<boolean>(true);
  constructor() {
     this.isLoggedIn$.next(this.isAuthenticated());
     this.isLoggedOut$.next(!this.isAuthenticated());
  }
  isAuthenticated(): boolean {
    return !!localStorage.getItem(APP_CONST.token);
  }
  login(credentials: CredentialsDto): Observable<LoginResponseDto> {
    return this.httpClient
      .post<LoginResponseDto>(APP_API.login, credentials)
      .pipe(tap((response) => {
        localStorage.setItem(APP_CONST.token, response.id)
        this.isLoggedIn$.next(true);
        this.isLoggedOut$.next(false);
      }));
  }
  logout() {
    localStorage.removeItem(APP_CONST.token);
     this.isLoggedIn$.next(false);
     this.isLoggedOut$.next(true);
  }
}
