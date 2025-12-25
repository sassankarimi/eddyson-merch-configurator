export interface Product {
  id: string;
  baseImageUrl: string;
  name: string;
  description: {
    title: string;
    intro: string;
  };
  pricing: {
    price: string;
    currency: string;
    taxInPercent: string;
  };
  options: ProductOption[];
}

export interface ProductOption {
  id: string;
  label: string;
  type: "color-palette" | "dropdown" | "file-upload";
  required: boolean;
  optionDetails: OptionDetails;
}

export interface OptionDetails {
  values: OptionValue[];
  accept?: string;
  maxFileSize?: string;
}

export interface OptionValue {
  id: string;
  value: string;
  relativeToBaseColor?: {
    hue: string;
    saturation: string;
  } | null;
  imageUrl?: string;
  recommendedImageWidth?: string;
  recommendedImageHeight?: string;
  minImageWidth?: string;
  minImageHeight?: string;
}
