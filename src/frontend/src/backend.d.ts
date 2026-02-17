import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface BookingRequest {
    name: string;
    email: string;
    preferredTime: string;
}
export interface backendInterface {
    createBookingRequest(name: string, email: string, preferredTime: string): Promise<void>;
    getBookingRequests(): Promise<Array<BookingRequest>>;
}
