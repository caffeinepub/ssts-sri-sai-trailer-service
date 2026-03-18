import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Inquiry {
    name: string;
    email: string;
    message: string;
    phone: string;
}
export interface backendInterface {
    addInquiry(id: string, name: string, phone: string, email: string, message: string): Promise<void>;
    findInquiries(searchText: string): Promise<Array<Inquiry>>;
    getAllInquiries(): Promise<Array<Inquiry>>;
    getInquiry(id: string): Promise<Inquiry>;
}
