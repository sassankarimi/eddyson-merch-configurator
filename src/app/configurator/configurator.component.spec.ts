import { ComponentFixture, TestBed } from "@angular/core/testing";
import { ConfiguratorComponent } from "./configurator.component";
import { ProductService } from "../services/product.service";
import {
  PricingService,
  ProductOptionPriceModifier,
} from "../services/pricing.service";
import { of } from "rxjs";
import { fakeAsync, flushMicrotasks, tick } from "@angular/core/testing";

// Testprodukt zur Simulation der Daten. Reduzierter Umfang für die Tests.
const mockProduct = {
  id: "product|test",
  baseImageUrl: "",
  name: "Testprodukt",
  description: {
    title: "Testtitel",
    intro: "Beschreibung",
  },
  pricing: {
    price: "10.00",
    currency: "EUR",
    taxInPercent: "19",
  },
  options: [
    {
      id: "color",
      label: "Farbe",
      type: "color-palette",
      required: true,
      optionDetails: {
        values: [
          { id: "color|1", value: "#ffffff" },
          { id: "color|2", value: "#000000" },
        ],
      },
    },
    {
      id: "size",
      label: "Größe",
      type: "dropdown",
      required: true,
      optionDetails: {
        values: [
          { id: "size|1", value: "S" },
          { id: "size|2", value: "M" },
        ],
      },
    },
    {
      id: "logo-upload",
      label: "Logo",
      type: "file-upload",
      required: false,
      optionDetails: {
        values: [{ id: "logoUpload|1", value: "Torso" }],
        accept: "image/png",
        maxFileSize: "1MB",
      },
    },
  ],
};

/** Mock für ProductService, der das Testprodukt liefert. */
class MockProductService {
  getProduct() {
    return of(mockProduct as any);
  }
}

/**
 * Mock für PricingService, der für jede Option einen festen Aufschlag von 1 EUR
 * zurückgibt. So lassen sich die Preisberechnungen leicht verifizieren.
 */
class MockPricingService {
  getPriceModifier(productId: string, optionValueId: string) {
    const modifier: ProductOptionPriceModifier = {
      productId,
      optionValueId,
      fixedAmount: 1,
    };
    return of(modifier);
  }
}

describe("ConfiguratorComponent", () => {
  let component: ConfiguratorComponent;
  let fixture: ComponentFixture<ConfiguratorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfiguratorComponent],
      providers: [
        { provide: ProductService, useClass: MockProductService },
        { provide: PricingService, useClass: MockPricingService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ConfiguratorComponent);
    component = fixture.componentInstance;
  });

  it("sollte erstellt werden", () => {
    expect(component).toBeTruthy();
  });

  it("sollte das Produkt zunächst undefined haben", () => {
    expect(component.product).toBeUndefined();
  });

  it("sollte nach Initialisierung den Grundpreis laden", fakeAsync(() => {
    fixture.detectChanges();
    // ngOnInit + Produkt-Load abarbeiten
    tick();
    // Signal-/Observable-Effekte können in Microtasks laufen
    flushMicrotasks();
    tick();
    const basePrice = parseFloat(mockProduct.pricing.price);
    expect(component.currentPrice()).toBe(basePrice);
  }));

  it("sollte den Preis erhöhen, wenn eine Farbe ausgewählt wird", fakeAsync(() => {
    fixture.detectChanges();
    tick();
    flushMicrotasks();
    tick();

    const basePrice = parseFloat(mockProduct.pricing.price);

    component.selectedColor.set("color|2");
    fixture.detectChanges();
    // Preisberechnung läuft reaktiv (combineLatest + switchMap)
    flushMicrotasks();
    tick();

    expect(component.currentPrice()).toBe(basePrice + 1);
  }));

  it("sollte den Preis für Farbe und Größe addieren", fakeAsync(() => {
    fixture.detectChanges();
    tick();
    flushMicrotasks();
    tick();

    const basePrice = parseFloat(mockProduct.pricing.price);

    component.selectedColor.set("color|2");
    component.selectedSize.set("size|2");
    fixture.detectChanges();
    flushMicrotasks();
    tick();

    // Zwei Optionen à 1 EUR
    expect(component.currentPrice()).toBe(basePrice + 2);
  }));
});
