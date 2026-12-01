import { AsyncPipe } from '@angular/common';
import { Component, inject, OnDestroy, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ToastrService } from 'ngx-toastr';
import { filter, map, Subscription, take, tap, timer } from 'rxjs';

@Component({
  imports: [AsyncPipe],
  selector: 'app-hot-cold',
  styleUrl: './hot-cold.css',
  templateUrl: './hot-cold.html',
})
export class HotCold  {
  // Chaud ou froid ?
  timer$ = timer(0, 1000);
  timerDouble$ = this.timer$.pipe(
    map((x) => x * 2),
    tap((x) => console.log('double x : ' + x)),
  );
  timer = 0;
  toastr = inject(ToastrService);
  // subscribtion = new Subscription();
  constructor() {
    // 1ére inscription
    //this.subscribtion.add(
      this.timer$
      // 0 1 2 3 4
      .pipe(
        // 0 1 2 3 4
        map((x) => x * 3),
        // 0 3 6 9 12
        filter((val) => val % 2 == 0),
        // 0 6 12
        takeUntilDestroyed()
      )
      .subscribe({
        next: (val) => console.log(val),
      });

    // 2éme inscriptions
    // setTimeout(
    //   () => {
    //     this.timer$.subscribe({
    //       next: (val) => this.toastr.info(''+val),
    //       complete: () => this.toastr.error('Fin')
    //     });
    // //   }, 3000
    // // )
    // this.timer$.subscribe({next: val => this.timer = val})
  }
  // ngOnDestroy(): void {
  //   this.subscribtion.unsubscribe();
  // }
}
