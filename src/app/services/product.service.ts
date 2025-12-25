import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model';

/**
 * Service zum Laden der Produktdaten. Derzeit werden die Daten aus einer
 * lokalen JSON-Datei geladen. In einem realen Szenario könnte hier eine
 * HTTP-API aufgerufen werden.
 */
@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private http: HttpClient) {}

  /**
   * Liefert das aktuelle Produkt. Die Rückgabe ist ein Observable, damit
   * Komponenten sich asynchron anmelden können.
   */
  getProduct(): Observable<Product> {
    // Die Daten werden aus dem public-Verzeichnis geladen. In Angular 19 werden
    // Dateien aus dem Ordner `public` direkt im Webserver verfügbar gemacht.
    // Daher entfällt der Präfix `assets/`.
    return this.http.get<Product>('data/product.json');
  }
}