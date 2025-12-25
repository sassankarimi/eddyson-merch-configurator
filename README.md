# Eddyson Merch – Interaktiver Produkt-Konfigurator

Dieses Projekt implementiert einen interaktiven Produkt-Konfigurator für Merch-Artikel (z. B. T-Shirts).
Die Anwendung wurde als Take-Home-Assignment konzipiert und mit Fokus auf moderne Angular-Architektur
(**Angular CLI 19.2.x**), sauberen Code und gute Testbarkeit umgesetzt.

---

## Ausführen & Testen

### Voraussetzungen

- **Node.js v20.18.1**
- **npm v11.6.2**

> Hinweis: Diese Versionen entsprechen der lokalen Entwicklungsumgebung, mit der das Projekt umgesetzt
> und getestet wurde. Neuere Node.js-20.x-Versionen sollten ebenfalls kompatibel sein.

---

### Installation

```bash
npm install
```

### Entwicklungsserver starten

```bash
npm start
```

Die Anwendung ist anschließend unter  
**http://localhost:4200/configurator**  
erreichbar.

---

### Tests ausführen

```bash
npm test
```

Die Tests werden mit **Karma + Jasmine** in einem Headless-Browser ausgeführt.

---

## Getroffene Annahmen

- Es existiert genau **ein Produkt**, das aus einer lokalen JSON-Datei
  (`public/data/product.json`) geladen wird.
- Preisaufschläge pro Option (Farbe, Größe, Logo-Position) werden simuliert
  und nicht von einem echten Backend bezogen.
- Der Fokus liegt auf **Architektur, Reaktivität und Code-Qualität**, nicht auf
  einer vollständigen Shop-Implementierung.

---

## Design-Entscheidungen

### Standalone-Architektur

- Die Anwendung verwendet ausschließlich **Standalone Components**.
- Es existieren keine NgModules (`AppModule`, `ConfiguratorModule`).
- Routing wird über `provideRouter()` konfiguriert.

**Begründung:**  
Dies entspricht dem aktuellen Angular-Standard (≥ v17) und reduziert Boilerplate
sowie Komplexität erheblich.

---

### State-Management: Signals & RxJS

- **Angular Signals** werden für lokalen UI-State (Auswahl, aktueller Preis) genutzt.
- **RxJS** kommt gezielt bei asynchronen Datenflüssen zum Einsatz
  (Produkt-Load, Preisberechnung).
- Die Preislogik basiert auf `combineLatest`, `switchMap` und klarer Trennung von
  State und Side-Effects.

---

### Services

- Services liegen zentral unter `src/app/services`.
- Keine Services im Feature-Ordner (`configurator`).
- Klare Verantwortlichkeiten:
  - `ProductService` → Produktdaten
  - `PricingService` → Preisaufschläge

---

## Teststrategie

### Implementierte Tests

- **Unit-Tests für Services**
  - `ProductService` (HTTP-Mocks mit `provideHttpClient()` und
    `provideHttpClientTesting()`)
  - `PricingService`
- **Component-Tests**
  - Preisänderung bei Auswahl von Farbe
  - Additive Preisberechnung bei Kombination von Farbe und Größe
  - **funktionale Provider**
    (`provideRouter()`, `provideHttpClient()`, `provideHttpClientTesting()`)

### Test-Philosophie

- Tests prüfen fachliches Verhalten, nicht Implementierungsdetails.
- Asynchrone Logik wird stabil getestet mit `flushMicrotasks()` und `tick()`.

---

## Konzeptionelle Überlegungen

- Klare Trennung von Darstellung (Templates) und Logik (Components/Services)
- Reaktive Preisberechnung ohne imperativen Code
- Gute Erweiterbarkeit für weitere Optionen oder Produkte
- Fokus auf Performance und Wartbarkeit

---

## CSS & Styling

### Eingesetzte Techniken

- **SCSS**
- **CSS-Variablen** für Farben und Design-Tokens
- **Angular Material MDC Design Tokens**
- **Pill-/Rounded Buttons** (`border-radius: 999px`)
- **CSS-Filter** (`hue-rotate`, `saturate`) zur Farbanpassung von Produktbildern

---

## Verbesserungen & nächste Schritte (optional)

- Persistenter Warenkorb (z. B. LocalStorage)
- Unterstützung mehrerer Produkte
- Mengen- und Staffelpreise
- Drag-&-Drop-Logo-Positionierung
- End-to-End-Tests (z. B. Cypress)

---

## Fazit

Dieses Projekt demonstriert eine moderne Angular-Architektur mit Fokus auf
Wartbarkeit, Testbarkeit und sauberen, reaktiven Code.
Die Struktur ist bewusst so gewählt, dass der Konfigurator problemlos zu einer
vollwertigen E-Commerce-Komponente erweitert werden kann.
