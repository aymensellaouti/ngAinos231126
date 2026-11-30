import { Component, computed, effect, inject, input, OnInit, signal } from '@angular/core';
import { Cv } from '../model/cv';
import { CvService } from '../services/cv.service';
import { Router } from '@angular/router';
import { APP_ROUTES } from '../../config/routes.config';
import { DefaultImagePipe } from '../pipes/default-image-pipe';
import { AuthService } from '../../auth/service/auth.service';

@Component({
  selector: 'app-details-cv',
  templateUrl: './details-cv.component.html',
  styleUrls: ['./details-cv.component.css'],
  imports: [DefaultImagePipe],
})
export class DetailsCvComponent implements OnInit {
  id = input.required<number>();
  authService = inject(AuthService);
  cvService = inject(CvService);
  cv = signal<Cv| null>(null)
  router = inject(Router);
  // notFoundEffect = effect(() => {
  //   if (!this.cv()) {
  //     this.router.navigate([APP_ROUTES.cv]);
  //   }
  // });

  ngOnInit(): void {
    this.cvService.getCvByIdFromApi(this.id()).subscribe({
      next: (cvsApi) => this.cv.set(cvsApi),
      error: (e) => {
        this.router.navigate([APP_ROUTES.cv]);
      },
    });
    //if (!this.cv())this.router.navigate([APP_ROUTES.cv]);
  }
  deleteCv() {
    const cv = this.cv();
    if (cv) {
      this.cvService.deleteCvByIdFromApi(cv).subscribe({
        next: () => this.router.navigate([APP_ROUTES.cv]),
        error: (e) => console.log({erreur:e})
      });

    }
  }
}
