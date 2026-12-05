export type ProductStatus = 'Released' | 'Coming Soon' | 'In Development' | 'Future Projects';

export type ProductCategoryId =
  | 'all'
  | 'ai-software'
  | 'automation'
  | 'developer-platforms'
  | 'connected-hardware'
  | 'research-labs';

export interface ProductCategory {
  id: ProductCategoryId;
  name: string;
  description: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  isPlaceholder: boolean;
  name: string;
  shortTitle?: string;
  tagline: string;
  categoryId: Exclude<ProductCategoryId, 'all'>;
  categoryLabel: string;
  status: ProductStatus;
  websiteUrl?: string;
  pricingNote: string;
  image: string;
  gallery: string[];
  shortDescription: string;
  overview: string;
  highlights: string[];
  specs: ProductSpec[];
  placeholderSlotCode?: string;
}

export interface InquiryFormData {
  productName: string;
  name: string;
  email: string;
  company: string;
  message: string;
}
