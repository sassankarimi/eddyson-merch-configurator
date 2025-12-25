import { Component, Input, Output, EventEmitter } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ProductOption } from "../../models/product.model";

@Component({
  selector: "app-size-option",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./size-option.component.html",
  styleUrls: ["./size-option.component.scss"],
})
export class SizeOptionComponent {
  /** Option, die die Größenwerte enthält */
  @Input() option!: ProductOption;
  /** Aktuell ausgewählter Optionswert (ID) */
  @Input() selected: string | null = null;
  /** Event, das bei einer Auswahländerung ausgelöst wird */
  @Output() selectedChange = new EventEmitter<string>();

  /** Handler für die Auswahl eines Größenwerts */
  onSelect(id: string): void {
    this.selectedChange.emit(id);
  }
}
