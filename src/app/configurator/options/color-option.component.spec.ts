import { ComponentFixture, TestBed } from "@angular/core/testing";
import { ColorOptionComponent } from "./color-option.component";
import { ProductOption } from "../../models/product.model";

describe("ColorOptionComponent", () => {
  let component: ColorOptionComponent;
  let fixture: ComponentFixture<ColorOptionComponent>;

  const mockOption: ProductOption = {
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
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ColorOptionComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(ColorOptionComponent);
    component = fixture.componentInstance;
    component.option = mockOption;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should emit selectedChange when a color is selected", () => {
    spyOn(component.selectedChange, "emit");
    component.onSelect("color|2");
    expect(component.selectedChange.emit).toHaveBeenCalledWith("color|2");
  });
});
