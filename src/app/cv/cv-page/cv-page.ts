import { Component, inject, signal } from '@angular/core';
import { CvList } from '../cv-list/cv-list';
import { CvCard } from '../cv-card/cv-card';
import { Cv } from '../model/cv';
import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';
import { Btc2UsdPipe } from '../../pipes/btc2-usd-pipe';
import { LoggerService } from '../../services/logger.service';
import { SayHello } from '../../services/sayHello.service';
import { CvService } from '../services/cv.service';
import { EmbaucheComponent } from '../embauche/embauche.component';
import { ToastrService } from 'ngx-toastr';
import { rxResource } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';

@Component({
  imports: [CvList, CvCard, DatePipe, UpperCasePipe, Btc2UsdPipe, CurrencyPipe, EmbaucheComponent],
  selector: 'app-cv-page',
  styleUrl: './cv-page.css',
  templateUrl: './cv-page.html',
})
export class CvPage {
  cvs = signal<Cv[]>([]);
  today = new Date();
  cvService = inject(CvService);
  toastrService = inject(ToastrService);
  selectedCv = this.cvService.getSelectedCv();
  cvsResource = rxResource({
    stream: () =>
      this.cvService.getCvsFromApi().pipe(
        catchError((e) => {
          const fakeCvs = this.cvService.getCvs();
          this.toastrService.error(`Attention les cvs sont ficitifs veuillez contacter l'admin`);
          return of(fakeCvs());
        }),
      ),
    defaultValue: [],
  });
  constructor(
    private logger: LoggerService,
    private sayHello: SayHello,
  ) {
    // logger.log('je suis le cvPageComponent');
    // this.sayHello.hello()
    // this.cvService.getCvsFromApi().subscribe({
    //   next: (cvsApi) => this.cvs.set(cvsApi),
    //   error: (e) => {
    //
    //     this.cvs.set(fakeCvs());
    //   }
    // })
  }
  //cvs = this.cvService.getCvs()
}
