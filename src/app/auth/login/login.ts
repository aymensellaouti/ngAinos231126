import { Component, effect, inject, signal, WritableSignal } from '@angular/core';
import { CredentialsDto } from '../dto/credentials.dto';
import { email, form, minLength, required, FormField, FormRoot, validate } from '@angular/forms/signals';
import { AuthService } from '../service/auth.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { APP_ROUTES } from '../../config/routes.config';
import { firstValueFrom } from 'rxjs';


@Component({
  imports: [FormField, FormRoot],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  credentials: WritableSignal<CredentialsDto> = signal({
    email: '',
    password: '',
  });
  authService = inject(AuthService);
  toastr = inject(ToastrService);
  router = inject(Router);
  loginForm = form(
    this.credentials,
    (form) => {
      required(form.email, {
        message: 'champ obligatoire',
      });
      required(form.password, {
        message: 'trop court',
      });
      email(form.email, {
        message: 'email obligatoire',
      });
      minLength(form.password, 4);
      validate(form.email, context => {
        const blackListEmails = ["pirate@gmail.com"];
        if (blackListEmails.includes(context.value())) {
          return {kind: 'mail innaceptable', message:'cet email est blacklisté'};
        }
        return undefined;
      })
    },
    {
      submission: {
        action: async (form) => {
          const res = await firstValueFrom(this.authService.login(form().value()));
          if(res) {
              this.toastr.success('Bienvenu');
              this.router.navigate([APP_ROUTES.cv]);
              return;
            } else {
              this.toastr.error(`Veuillez vérifier vos credentials`);
              return { kind: 'serverError', message: 'Failed to submit form' };
            }
          }
      },
    },
  );

  showErrorEffect = effect(() => {
    console.log(this.loginForm().errors());
  });
}
