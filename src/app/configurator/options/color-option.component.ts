import { Component, Input, Output, EventEmitter } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ProductOption } from "../../models/product.model";

@Component({
  selector: "app-color-option",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./color-option.component.html",
  styleUrls: ["./color-option.component.scss"],
})
export class ColorOptionComponent {
  /** Die Option, die diese Komponente darstellt (muss den Typ color-palette haben) */
  @Input() option!: ProductOption;
  /** Der aktuell ausgewählte Wert */
  @Input() selected: string | null = null;
  /** EventEmitter, der bei Auswahländerungen ausgelöst wird */
  @Output() selectedChange = new EventEmitter<string>();
  /** Wird aufgerufen, wenn eine Farbe ausgewählt wird */
  onSelect(id: string): void {
    this.selectedChange.emit(id);
  }
}
