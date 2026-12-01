import { Component, computed, effect, inject, input, OnInit, signal } from '@angular/core';
import { Cv } from '../model/cv';
import { CvService } from '../services/cv.service';
import { Router } from '@angular/router';
import { APP_ROUTES } from '../../config/routes.config';
import { DefaultImagePipe } from '../pipes/default-image-pipe';
import { AuthService } from '../../auth/service/auth.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { catchError, EMPTY } from 'rxjs';
import { AutocompleteComponent } from '../autocomplete/autocomplete.component';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-details-cv',
  templateUrl: './details-cv.component.html',
  styleUrls: ['./details-cv.component.css'],
  imports: [DefaultImagePipe, AutocompleteComponent, AsyncPipe],
})
export class DetailsCvComponent implements OnInit {
  authService = inject(AuthService);
  cvService = inject(CvService);
  //cv = signal<Cv| null>(null)
  router = inject(Router);
  id = input.required<number>();
  cvResource = rxResource({
    stream: () => this.cvService.getCvByIdFromApi(this.id()).pipe(
      catchError(() => {
        this.router.navigate([APP_ROUTES.cv]);
        return EMPTY;
      })
    )
  })
  // notFoundEffect = effect(() => {
  //   if (!this.cv()) {
  //     this.router.navigate([APP_ROUTES.cv]);
  //   }
  // });

  ngOnInit(): void {

    //if (!this.cv())this.router.navigate([APP_ROUTES.cv]);
  }
  deleteCv() {
    const cv = this.cvResource.value();
    if (cv) {
      this.cvService.deleteCvByIdFromApi(cv).subscribe({
        next: () => this.router.navigate([APP_ROUTES.cv]),
        error: (e) => console.log({erreur:e})
      });

    }
  }
}
