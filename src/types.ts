export interface Property {
  id: number;
  title: string;
  price: string;
  loc: string;
  type: string;
  img: string;
  description: string;
  features: string;
  bedrooms?: number;
  bathrooms?: number;
  sqft?: number;
  rera_number?: string;
  created_at: string;
}

export interface Blog {
  id: number;
  title: string;
  date: string;
  img: string;
  category: string;
  content: string;
  created_at: string;
}
