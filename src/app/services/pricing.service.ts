import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";

/**
 * Schnittstelle entsprechend der Aufgabenstellung. Für jede Option gibt es einen
 * Preisaufschlag oder -abschlag. Der Betrag kann auch null sein, dann wird
 * keine Änderung vorgenommen.
 */
export interface ProductOptionPriceModifier {
  productId: string;
  optionValueId: string;
  fixedAmount: number | null;
}

/**
 * Service zum Abrufen von Preisänderungen für Produktoptionen. Da keine echte
 * API vorhanden ist, wird hier eine einfache Map verwendet, die feste
 * Preisaufschläge definiert. In einer realen Anwendung würde diese Logik
 * durch HTTP‑Aufrufe ersetzt.
 */
@Injectable({
  providedIn: "root",
})
export class PricingService {
  /**
   * Feste Preisaufschläge/‑abschläge für Optionswerte. Die IDs entsprechen den
   * IDs der Optionswerte aus der Produktdefinition.
   */
  private modifiers: Record<string, number | null> = {
    "color|1": 0,
    "color|2": 1.99,
    "color|3": 2.49,
    "size|1": 0,
    "size|2": 2.0,
    "size|3": 3.0,
    "size|4": 4.0,
    "logoUpload|1": 5.0,
    // Kleine Logopositionen (Brust links/rechts) sind günstiger als der große Druck
    "logoUpload|2": 3.0,
    "logoUpload|3": 3.0,
  };

  /**
   * Gibt den Preisaufschlag für die übergebene Option zurück. Die Antwort
   * entspricht dem Format der API aus der Aufgabenstellung. Es wird ein
   * Observable zurückgegeben, um die asynchrone Natur eines HTTP‑Aufrufs
   * nachzubilden.
   */
  getPriceModifier(
    productId: string,
    optionValueId: string
  ): Observable<ProductOptionPriceModifier> {
    const modifier = this.modifiers[optionValueId] ?? 0;
    return of({
      productId,
      optionValueId,
      fixedAmount: modifier,
    });
  }
}
