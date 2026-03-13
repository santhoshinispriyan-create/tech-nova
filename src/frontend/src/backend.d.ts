import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Product {
    id: bigint;
    featured: boolean;
    features: Array<string>;
    name: string;
    description: string;
    specs: Array<[string, string]>;
    imageUrl?: string;
    category: Category;
    brand: string;
    price: number;
}
export interface Order {
    id: bigint;
    customerName: string;
    paymentMethod: string;
    email: string;
    totalAmount: number;
    address: string;
    timestamp: string;
    items: Array<OrderItem>;
}
export interface Review {
    reviewerName: string;
    comment: string;
    timestamp: string;
    rating: bigint;
}
export interface OrderItem {
    productId: bigint;
    quantity: bigint;
    price: number;
}
export enum Category {
    Smartphone = "Smartphone",
    Smartwatch = "Smartwatch",
    Laptop = "Laptop",
    Accessory = "Accessory"
}
export interface backendInterface {
    addProduct(product: Product): Promise<void>;
    addReview(productId: bigint, reviewerName: string, rating: bigint, comment: string, timestamp: string): Promise<void>;
    getAllProducts(): Promise<Array<Product>>;
    getFeaturedProducts(): Promise<Array<Product>>;
    getOrders(): Promise<Array<Order>>;
    getProductById(id: bigint): Promise<Product>;
    getProductsByCategory(category: Category): Promise<Array<Product>>;
    getReviewsByProduct(productId: bigint): Promise<Array<Review>>;
    getSubscribers(): Promise<Array<string>>;
    placeOrder(customerName: string, email: string, address: string, paymentMethod: string, items: Array<OrderItem>, totalAmount: number, timestamp: string): Promise<bigint>;
    seedProducts(): Promise<void>;
    subscribeNewsletter(email: string): Promise<void>;
}
