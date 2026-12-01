import {  inject, Injectable, Signal, signal } from '@angular/core';
import { Cv } from '../model/cv';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { APP_API } from '../../config/api.config';
import { Observable } from 'rxjs';
import { APP_CONST } from '../../config/const.config';



@Injectable({
  providedIn: 'root',
})
export class CvService {
  httpClient = inject(HttpClient);
  #cvs = signal([
    new Cv(1, 'sellaouti', 'aymen', 'teacher', '12324', '', 44),
    new Cv(2, 'sellaouti', 'skander', 'enfant', '12324', '       ', 8),
    new Cv(3, 'Hever', 'Laurent', 'Computer Science', '4444', 'rotating_card_profile3.png', 41),
  ]);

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
    return this.httpClient.get<Cv[]>(APP_API.cv);
  }
  getCvByIdFromApi(id: number): Observable<Cv> {
    return this.httpClient.get<Cv>(APP_API.cv + id);
  }
  deleteCvByIdFromApi(cv: Cv): Observable<{ count: number }> {
    return this.httpClient.get<{ count: number }>(APP_API.cv + cv.id);
  }

  /**
   * Recherche les cvs dont le name contient la chaine name passée en paramètre
   * @param name : string
   * @returns cvs Cv[]
   */
  selectByName(name: string) {
    const search = `{"where":{"name":{"like":"%${name}%"}}}`;
    const params = new HttpParams().set('filter', search);
    return this.httpClient.get<any>(APP_API.cv, { params });
  }
  /**
   * Recherche les cvs dont la valeur est égale à la chaine passée en paramètre
   * @param property : string, la propriété sur laquelle on va requeter
   * @param value : string, la valeur de la propriété sur laquelle on va requeter
   * @returns cvs Cv[]
   */
  selectByProperty(property: string, value: string) {
    const search = `{"where":{"${property}":"${value}"}}`;
    const params = new HttpParams().set('filter', search);
    return this.httpClient.get<Cv[]>(APP_API.cv, { params });
  }
}
