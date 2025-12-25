import { TestBed } from "@angular/core/testing";
import {
  HttpClientTestingModule,
  HttpTestingController,
  provideHttpClientTesting,
} from "@angular/common/http/testing";
import { ProductService } from "./product.service";
import { Product } from "../models/product.model";
import { provideHttpClient } from "@angular/common/http";

describe("ProductService", () => {
  let service: ProductService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ProductService,
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    service = TestBed.inject(ProductService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });

  it("should retrieve product data from JSON file", () => {
    const mockProduct: Product = {
      id: "product|1",
      baseImageUrl: "images/product.png",
      name: "Test",
      description: {
        title: "Testtitel",
        intro: "Intro",
      },
      pricing: {
        price: "5.00",
        currency: "EUR",
        taxInPercent: "19",
      },
      options: [],
    };
    service.getProduct().subscribe((data) => {
      expect(data).toEqual(mockProduct);
    });
    const req = httpMock.expectOne("data/product.json");
    expect(req.request.method).toBe("GET");
    req.flush(mockProduct);
  });
});
