import axios from "axios";
import type { Product, ProductInput } from "../types/Product";

const api = axios.create({
  baseURL: "/api", headers: {"Content-Type": "application/json"} });

export const productApi = {getList: () => api.get<Product[]>("/product"),
insert: (data: ProductInput) => api.post<string>("/product/write", data),
getDetail: (num: number) => api.get<Product>(`/product/${num}`),
update: (num: number, data: Product) => api.put<string>(`/product/${num}`, data),
delete: (num: number) => api.delete<string>(`/product/${num}`)
};
