import { Component, Input, Output, EventEmitter } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ProductOption } from "../../models/product.model";

@Component({
  selector: "app-logo-upload",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./logo-upload.component.html",
  styleUrls: ["./logo-upload.component.scss"],
})
export class LogoUploadComponent {
  /** Die Upload-Option aus der Produktdefinition */
  @Input() option!: ProductOption;
  /** Aktuell ausgewählte Position des Logos (ID des OptionValue). Wird von außen gesetzt. */
  @Input() selectedPosition: string | null = null;

  /** EventEmitter, der das ausgewählte File überträgt */
  @Output() fileSelected = new EventEmitter<File>();
  /** EventEmitter für die Auswahl einer Logo-Position */
  @Output() positionChange = new EventEmitter<string>();

  /** Handler für Dateiauswahl. Validiert die Dateigröße und gibt das erste selektierte File weiter. */
  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      // Prüfe die maximal zulässige Dateigröße aus der Option (z.B. "12MB")
      const maxSize = this.option.optionDetails.maxFileSize;
      console.log("Max file size from option details:", maxSize);
      if (maxSize) {
        const match = /([\d.]+)\s*MB/i.exec(maxSize);
        if (match) {
          const maxBytes = parseFloat(match[1]) * 1024 * 1024;
          if (file.size > maxBytes) {
            window.alert(
              `Die Datei überschreitet die maximale Größe von ${maxSize}. Bitte wähle eine kleinere Datei.`
            );
            return;
          }
        }
      }
      this.fileSelected.emit(file);
    }
  }

  /** Handler für die Auswahl der Position. Sendet die ID des gewählten Optionswertes nach außen. */
  onPositionChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.positionChange.emit(select.value);
  }

  /**
   * Ermittelt das aktuell ausgewählte Optionsobjekt für die Logo‑Position. Wenn
   * keine Position gewählt ist, wird der erste Eintrag zurückgegeben. So
   * können z.B. empfohlene Bildgrößen im Template angezeigt werden.
   */
  get selectedValue(): any {
    const values = this.option.optionDetails.values;
    // Fallback: erster Wert
    const fallback = values && values.length > 0 ? values[0] : null;
    if (!this.selectedPosition) {
      return fallback;
    }
    return (
      values.find((val: any) => val.id === this.selectedPosition) || fallback
    );
  }
}
