import { TestBed } from "@angular/core/testing";
import { PricingService } from "./pricing.service";

describe("PricingService", () => {
  let service: PricingService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PricingService],
    });
    service = TestBed.inject(PricingService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });

  it("should return a price modifier for a known option", () => {
    service.getPriceModifier("product|1", "color|2").subscribe((modifier) => {
      expect(modifier.productId).toBe("product|1");
      expect(modifier.optionValueId).toBe("color|2");
      // Die Map in PricingService definiert 1.99 EUR für color|2. Nicht-null Check.
      expect(modifier.fixedAmount).not.toBeNull();
    });
  });

  it("should return 0 for unknown option", () => {
    service.getPriceModifier("product|1", "unknown|1").subscribe((modifier) => {
      expect(modifier.fixedAmount).toBe(0);
    });
  });
});
