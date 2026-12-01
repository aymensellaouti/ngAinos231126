import {  inject, Injectable, Injector, Signal, signal } from '@angular/core';
import { Cv } from '../model/cv';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { APP_API } from '../../config/api.config';
import { Observable } from 'rxjs';
import { APP_CONST } from '../../config/const.config';
import { toObservable } from '@angular/core/rxjs-interop';



@Injectable({
  providedIn: 'root',
})
export class FakeCvService {
  httpClient = inject(HttpClient);
  #cvs = signal([
    new Cv(1, 'sellaouti', 'aymen', 'teacher', '12324', '', 44),
    new Cv(2, 'sellaouti', 'skander', 'enfant', '12324', '       ', 8),
    new Cv(3, 'Hever', 'Laurent', 'Computer Science', '4444', 'rotating_card_profile3.png', 41),
  ]);
  injector = inject(Injector);
  #selectedCv = signal<Cv | null>(null);

  /**
   * Retourne la liste des cvs
   * @returns Cv[]
   */
  getCvs(): Signal<Cv[]> {
    return this.#cvs.asReadonly();
  }

  getSelectedCv() {
    return this.#selectedCv.asReadonly();
  }

  selectCv(cv: Cv) {
    this.#selectedCv.set(cv);
  }

  /**
   *
   * Cherche un cv avec son id dans lai liste fictive de cvs
   *
   * @param id
   * @returns Cv | null
   */
  findCvById(id: number): Cv | null {
    return this.#cvs().find((cv) => cv.id == id) ?? null;
  }

  /**
   *
   * Supprime un cv s'il le trouve
   *
   * @param cv : Cv
   * @returns boolean
   */
  deleteCv(cv: Cv): void {
    this.#cvs.update((cvs) => cvs.filter((cvE) => cvE != cv));
  }

  getCvsFromApi(): Observable<Cv[]> {
    return toObservable(this.#cvs, {
      injector: this.injector
    });
  }
  getCvByIdFromApi(id: number): Observable<Cv> {
    return this.httpClient.get<Cv>(APP_API.cv + id);
  }
  deleteCvByIdFromApi(cv: Cv): Observable<{count:number}> {
        return this.httpClient.get<{ count: number }>(APP_API.cv + cv.id);
  }
}
