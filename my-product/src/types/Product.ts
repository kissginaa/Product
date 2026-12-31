export interface Product {
  num: number;
  name: string;
  price: number;
  amount: number | null;
}

export type ProductInput = Omit<Product, "num">;

/*
type ProductInput = {
  name: string;
  price: number;
  amount: number | null;
}; */