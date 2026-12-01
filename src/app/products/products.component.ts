import { Component, inject, signal } from "@angular/core";
import { BehaviorSubject, concatMap, map, Observable, scan, takeWhile } from "rxjs";
import { Product } from "./dto/product.dto";
import { AsyncPipe } from "@angular/common";
import { Settings } from "./dto/product-settings.dto";
import { ProductService } from "./services/product.service";

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css'],
  imports: [AsyncPipe],
})
export class ProductsComponent {
  productService = inject(ProductService)
  setting: Settings = {
    skip:0,
    limit:12
  };
  isDisabled = signal(false);
  settings$ = new BehaviorSubject<Settings>(this.setting);
  /* Todo : Faire le nécessaire pour créer le flux des produits à afficher */
  products$: Observable<Product[]> = this.settings$.pipe(
    // {0,12} {12,12} {24,12} {36,12} {48,12}
    // concatMap et mergeMap (j'ai besoin de tout) => contactMap(j'ai besoin de l'ordre)
    concatMap(settings => this.productService.getProducts(settings)),
    // getProducts(0,12) getProducts(12,12) getProducts(24,12) getProducts(36,12)
    takeWhile(response => {
      if(response.skip <= response.total) return true;
      this.isDisabled.set(true);
      return false;
    }, true),
    map(response => response.products),
    // products(0,12) products(12,12) products(24,12)
    scan((oldProducts, newProducts) => ([...newProducts, ...oldProducts]))
    // products(0,12) [products(0,12) products(12,12)]  [products(0,24) products(24,36)]
  );




  moreProducts() {
    this.setting = {...this.setting, skip: this.setting.skip + this.setting.limit};
    this.settings$.next(this.setting)
  }
}
