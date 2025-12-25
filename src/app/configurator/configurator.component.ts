import { Component, DestroyRef, OnInit, inject, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MatButtonModule } from "@angular/material/button";
import { MatSnackBar, MatSnackBarModule } from "@angular/material/snack-bar";
// Import der eigenständigen Unterkomponenten für die Optionen
import { ColorOptionComponent } from "./options/color-option.component";
import { SizeOptionComponent } from "./options/size-option.component";
import { LogoUploadComponent } from "./options/logo-upload.component";
import { ProductService } from "../services/product.service";
import { Product, ProductOption } from "../models/product.model";
import { PricingService } from "../services/pricing.service";
import { combineLatest, of } from "rxjs";
import { filter, map, switchMap } from "rxjs/operators";
import { takeUntilDestroyed, toObservable } from "@angular/core/rxjs-interop";

@Component({
  selector: "app-configurator",
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    ColorOptionComponent,
    SizeOptionComponent,
    LogoUploadComponent,
    MatSnackBarModule,
  ],
  templateUrl: "./configurator.component.html",
  styleUrls: ["./configurator.component.scss"],
})
export class ConfiguratorComponent implements OnInit {
  /** DestroyRef wird für automatische Unsubscribe-Logik verwendet (Angular 16+). */
  private readonly destroyRef = inject(DestroyRef);
  /** Das aktuell geladene Produkt */
  product: Product | undefined;
  /** Produkt als Signal, damit RxJS-Streams sauber darauf reagieren können. */
  private readonly productSig = signal<Product | null>(null);
  /** Aktuell ausgewählte Farbe (OptionValue.id) */
  selectedColor = signal<string | null>(null);
  /** Aktuell ausgewählte Größe (OptionValue.id) */
  selectedSize = signal<string | null>(null);
  /** Aktueller Gesamtpreis des Produkts (inkl. Aufschläge). */
  currentPrice = signal<number>(0);
  /** Ausgewähltes Logo-File, falls vom Benutzer hochgeladen */
  selectedLogo = signal<File | null>(null);
  /** Aktuell ausgewählte Position des Logos. Standardmäßig null, wird beim Laden gesetzt */
  selectedLogoPosition = signal<string | null>(null);
  /** DataURL des hochgeladenen Logos, um eine Vorschau anzuzeigen */
  uploadedLogoDataUrl = signal<string | null>(null);

  /**
   * RxJS-Observables aus Signals.
   * Wichtig: `toObservable()` muss in einem Injection-Context aufgerufen werden.
   * Field-Initializers sind ein gültiger Injection-Context.
   */
  private readonly product$ = toObservable(this.productSig);
  private readonly selectedColor$ = toObservable(this.selectedColor);
  private readonly selectedSize$ = toObservable(this.selectedSize);
  private readonly selectedLogo$ = toObservable(this.selectedLogo);
  private readonly selectedLogoPosition$ = toObservable(
    this.selectedLogoPosition
  );
  constructor(
    private productService: ProductService,
    private pricingService: PricingService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    // Produktdaten aus der lokalen JSON-Datei laden
    this.productService
      .getProduct()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((p) => {
        this.product = p;
        this.productSig.set(p);
        // Sobald das Produkt geladen ist, wird der Startpreis gesetzt
        const base = parseFloat(p.pricing.price);
        this.currentPrice.set(base);
        // Setze die Standard-Position für das Logo (falls vorhanden)
        const logoOpt = p.options.find((o) => o.type === "file-upload");
        if (logoOpt && logoOpt.optionDetails.values.length > 0) {
          this.selectedLogoPosition.set(logoOpt.optionDetails.values[0].id);
        }
      });

    // Reaktive Preisberechnung:
    // - combineLatest reagiert auf jede Änderung der Auswahl
    // - switchMap sorgt dafür, dass veraltete Requests verworfen werden
    // - takeUntilDestroyed verhindert Memory-Leaks
    combineLatest([
      this.product$,
      this.selectedColor$,
      this.selectedSize$,
      this.selectedLogo$,
      this.selectedLogoPosition$,
    ])
      .pipe(
        // Erst starten, wenn das Produkt geladen ist
        filter(([product]) => !!product),
        switchMap(([product, colorId, sizeId, logoFile, logoPos]) => {
          const p = product as Product;
          const basePrice = parseFloat(p.pricing.price);

          // Für nicht ausgewählte Optionen verwenden wir einen „0“-Modifier,
          // damit combineLatest immer ein Array gleicher Länge liefert.
          const zero = of({
            productId: p.id,
            optionValueId: "none",
            fixedAmount: 0,
          });

          const color$ = colorId
            ? this.pricingService.getPriceModifier(p.id, colorId)
            : zero;
          const size$ = sizeId
            ? this.pricingService.getPriceModifier(p.id, sizeId)
            : zero;
          const logo$ =
            logoFile && logoPos
              ? this.pricingService.getPriceModifier(p.id, logoPos)
              : zero;

          return combineLatest([color$, size$, logo$]).pipe(
            map((mods) => {
              const modifierSum = mods.reduce(
                (sum, mod) => sum + (mod.fixedAmount ?? 0),
                0
              );
              return basePrice + modifierSum;
            })
          );
        }),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((price) => {
        this.currentPrice.set(price);
      });
  }

  /**
   * Empfängt das hochgeladene Logo aus der Logo‑Upload‑Komponente und speichert
   * es im Signal. Später kann dieses File verwendet werden, um eine Vorschau
   * zu generieren oder an den Server zu senden.
   */
  onLogoSelected(file: File): void {
    this.selectedLogo.set(file);
    // Logo-Datei asynchron in eine DataURL umwandeln, um sie im Bild
    // anzuzeigen. Sobald der Ladevorgang abgeschlossen ist, wird das
    // DataURL-Signal aktualisiert.
    const reader = new FileReader();
    reader.onload = () => {
      this.uploadedLogoDataUrl.set(reader.result as string);
    };
    reader.readAsDataURL(file);
    console.log("Logo-Datei ausgewählt:", file.name);
  }

  /**
   * Handler für die Auswahl einer Logo-Position. Aktualisiert das Signal
   * `selectedLogoPosition`.
   */
  onLogoPositionChange(positionId: string): void {
    this.selectedLogoPosition.set(positionId);
  }

  /** Gibt alle Optionen des gegebenen Typs zurück. */
  getOptionsByType(type: ProductOption["type"]): ProductOption[] {
    return this.product?.options.filter((opt) => opt.type === type) ?? [];
  }

  /**
   * Berechnet einen CSS-Filter für das Produktbild basierend auf der
   * ausgewählten Farbe. Falls die Farbe einen relativen Farbwert enthält,
   * werden `hue-rotate` und `saturate` entsprechend angewendet. Andernfalls
   * wird kein Filter gesetzt.
   */
  getColorFilter(): string {
    if (!this.product) {
      return "";
    }
    const colorOption = this.product.options.find(
      (opt) => opt.type === "color-palette"
    );
    if (!colorOption) {
      return "";
    }
    const selectedId = this.selectedColor();
    if (!selectedId) {
      return "";
    }
    const value = colorOption.optionDetails.values.find(
      (val) => val.id === selectedId
    );
    if (!value) {
      return "";
    }
    if (value.relativeToBaseColor) {
      const { hue, saturation } = value.relativeToBaseColor;
      return `hue-rotate(${hue}) saturate(${saturation})`;
    }
    return "";
  }

  /**
   * Liefert ein Style-Objekt zur Positionierung des Logo-Overlays basierend auf der
   * ausgewählten Position. Für zusätzliche Positionen können hier weitere
   * Koordinaten definiert werden.
   */
  getLogoPositionStyle(): { [key: string]: string } {
    const pos = this.selectedLogoPosition();
    // Standard: zentriert auf dem Torso
    let top = "35%";
    let left = "50%";
    let width = "30%";
    // Kleinere Logos links oder rechts auf der Brust
    if (pos === "logoUpload|2") {
      // Brust links – weiter oben und links, kleineres Logo
      top = "30%";
      left = "35%";
      width = "17%";
    } else if (pos === "logoUpload|3") {
      // Brust rechts – weiter oben und rechts, kleineres Logo
      top = "30%";
      left = "65%";
      width = "17%";
    }
    return {
      top,
      left,
      width,
      transform: "translate(-50%, -50%)",
    };
  }
  addToCart(): void {
    this.snackBar.open(
      "Produkt wurde erfolgreich zum Warenkorb hinzugefügt.",
      "OK",
      {
        duration: 5000,
        verticalPosition: "top",
        horizontalPosition: "center",
        panelClass: ["snackbar-primary"],
      }
    );
  }
}
