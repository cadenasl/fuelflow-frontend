export interface Delivery {
    id: string;
    driver: string;
    fuelType: "Diesel" | "Gasoline";
    gallons: number;
    destination: string;
    status: "Scheduled" | "In Transit" | "Delivered" | "Delayed";
}