import { Component, inject } from "@angular/core";
import { FormBuilder, AbstractControl, FormsModule, ReactiveFormsModule } from "@angular/forms";
import { debounceTime, distinctUntilChanged, switchMap, tap } from "rxjs";
import { CvService } from "../services/cv.service";
import { CvList } from "../cv-list/cv-list";
import { AsyncPipe } from "@angular/common";

@Component({
    selector: "app-autocomplete",
    templateUrl: "./autocomplete.component.html",
    styleUrls: ["./autocomplete.component.css"],
    standalone: true,
    imports: [FormsModule, ReactiveFormsModule, CvList, AsyncPipe],
})
export class AutocompleteComponent {
  formBuilder = inject(FormBuilder);
  cvService = inject(CvService);
  get search(): AbstractControl {
    return this.form.get("search")!;
  }
  form = this.formBuilder.group({ search: [""] });
  cvs$ = this.search.valueChanges
    .pipe(
      debounceTime(500),
      distinctUntilChanged(),
      switchMap(chaine => this.cvService.selectByName(chaine))
    )

  constructor() {
    // this.search.valueChanges
    // .pipe(debounceTime(500))
    // .subscribe({
    //   next: chaine => console.log(chaine)
    // })
  }
}
